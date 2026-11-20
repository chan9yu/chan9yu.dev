import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { NextRequest } from "next/server";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { getPortfolio, unlockPortfolio } from "../portfolio";

const { redisStore, redisTtl, fakeRedis } = vi.hoisted(() => {
	const redisStore = new Map<string, number>();
	const redisTtl = new Map<string, number>();

	return {
		redisStore,
		redisTtl,
		fakeRedis: {
			incr: async (key: string) => {
				const next = (redisStore.get(key) ?? 0) + 1;
				redisStore.set(key, next);
				return next;
			},
			expire: async (key: string, seconds: number) => {
				redisTtl.set(key, seconds);
				return 1;
			},
			del: async (key: string) => {
				redisStore.delete(key);
				return 1;
			}
		}
	};
});

vi.mock("@/shared/lib/redis", () => ({
	getRedis: () => fakeRedis,
	hasRedisCredentials: () => true
}));

const PASSWORD = "test-portfolio-password";
const CLIENT_IP = "203.0.113.7";

let workspace: string;

beforeAll(async () => {
	workspace = await mkdtemp(path.join(tmpdir(), "portfolio-route-"));
	const appDist = path.join(workspace, "portfolio", "dist");
	const lockDist = path.join(workspace, "portfolio-lock", "dist");
	await mkdir(path.join(workspace, "blog"));
	await mkdir(path.join(appDist, "assets"), { recursive: true });
	await mkdir(path.join(lockDist, "assets"), { recursive: true });
	await writeFile(path.join(appDist, "index.html"), "app-page");
	await writeFile(path.join(appDist, "assets", "index-hash.js"), "app-bundle");
	await writeFile(path.join(lockDist, "index.html"), "lock-page");
	await writeFile(path.join(lockDist, "assets", "lock-hash.js"), "lock-bundle");
	await writeFile(path.join(workspace, "portfolio", "outside.txt"), "outside");
});

afterAll(async () => {
	await rm(workspace, { recursive: true, force: true });
});

beforeEach(() => {
	vi.spyOn(process, "cwd").mockReturnValue(path.join(workspace, "blog"));
	vi.stubEnv("PORTFOLIO_PASSWORD", PASSWORD);
	redisStore.clear();
	redisTtl.clear();
});

type GetOptions = { cookie?: string; search?: string; ifNoneMatch?: string };

function get(segments: string[], { cookie, search = "", ifNoneMatch }: GetOptions = {}) {
	const headers = new Headers();
	if (cookie !== undefined) headers.set("cookie", cookie);
	if (ifNoneMatch !== undefined) headers.set("if-none-match", ifNoneMatch);

	const request = new NextRequest(`https://chan9yu.dev/portfolio/${segments.join("/")}${search}`, { headers });

	return getPortfolio(request, { params: Promise.resolve(segments.length === 0 ? {} : { path: segments }) });
}

function submit(password: string) {
	return unlockPortfolio(
		new NextRequest("https://chan9yu.dev/portfolio", {
			method: "POST",
			headers: { "content-type": "application/json", "x-forwarded-for": CLIENT_IP },
			body: JSON.stringify({ password })
		})
	);
}

async function unlockCookie() {
	const response = await submit(PASSWORD);
	const sessionCookie = response.cookies.get("portfolio_session");
	if (sessionCookie === undefined) {
		throw new Error("맞는 비밀번호에 쿠키가 없다");
	}

	return `portfolio_session=${sessionCookie.value}`;
}

describe("포트폴리오 잠금", () => {
	it("잠금을 풀지 않았거나 쿠키를 지어내면 앱 파일 대신 401을, 화면 주소에는 잠금 화면을 준다", async () => {
		for (const cookie of [undefined, "portfolio_session=forged"]) {
			const asset = await get(["assets", "index-hash.js"], { cookie });
			expect(asset.status).toBe(401);
			expect(await asset.text()).toBe("");

			const page = await get(["work"], { cookie });
			expect(page.status).toBe(401);
			expect(await page.text()).toBe("lock-page");
		}
	});

	it("잠금 화면의 파일은 쿠키 없이 받는다", async () => {
		const response = await get(["_lock", "assets", "lock-hash.js"]);

		expect(response.status).toBe(200);
		expect(await response.text()).toBe("lock-bundle");
	});

	it("맞는 비밀번호로 받은 쿠키로 앱 파일과 화면 주소를 열고, 응답은 CDN이 캐시하지 않는다", async () => {
		const cookie = await unlockCookie();

		const asset = await get(["assets", "index-hash.js"], { cookie });
		expect(await asset.text()).toBe("app-bundle");
		expect(asset.headers.get("cache-control")).toMatch(/^private/);

		const page = await get(["work", "remotevs"], { cookie });
		expect(page.status).toBe(200);
		expect(await page.text()).toBe("app-page");
		expect(page.headers.get("cache-control")).toMatch(/^private/);
	});

	it("캐시를 다시 확인하는 요청도 쿠키를 본다. 쿠키가 없으면 ETag가 맞아도 304 대신 401을 준다", async () => {
		const cookie = await unlockCookie();
		const first = await get(["assets", "index-hash.js"], { cookie });
		const etag = first.headers.get("etag");
		if (etag === null) {
			throw new Error("앱 파일 응답에 ETag가 없다");
		}

		expect((await get(["assets", "index-hash.js"], { cookie, ifNoneMatch: etag })).status).toBe(304);
		expect((await get(["assets", "index-hash.js"], { ifNoneMatch: etag })).status).toBe(401);
	});

	it("다섯 번 틀리면 맞는 비밀번호도 10분 동안 막는다", async () => {
		for (let attempt = 1; attempt <= 4; attempt += 1) {
			expect((await submit("wrong")).status).toBe(401);
		}

		expect((await submit("wrong")).status).toBe(429);
		expect([...redisTtl.values()]).toEqual([600]);

		const blocked = await submit(PASSWORD);
		expect(blocked.status).toBe(429);
		expect(blocked.cookies.get("portfolio_session")).toBeUndefined();
	});

	it("동시에 보낸 요청도 다섯 번까지만 비밀번호와 비교한다", async () => {
		const passwords = [...Array.from({ length: 9 }, () => "wrong"), PASSWORD];
		const responses = await Promise.all(passwords.map(submit));
		const lastResponse = responses.at(-1);

		expect(responses.filter((response) => response.status === 401)).toHaveLength(4);
		expect(lastResponse?.status).toBe(429);
		expect(lastResponse?.cookies.get("portfolio_session")).toBeUndefined();
	});

	it("잠금을 푼 브라우저가 비밀번호가 붙은 링크를 다시 열면 비밀번호를 뗀 주소로 보낸다", async () => {
		const cookie = await unlockCookie();
		const response = await get(["work"], { cookie, search: `?tab=1&password=${PASSWORD}` });

		expect(response.status).toBe(303);
		expect(response.headers.get("location")).toBe("https://chan9yu.dev/portfolio/work?tab=1");
	});

	it("경로에 ..이 있으면 빌드 결과 밖의 파일을 읽지 않는다", async () => {
		const cookie = await unlockCookie();

		for (const segments of [
			["..", "outside.txt"],
			["_lock", "..", "..", "outside.txt"]
		]) {
			const response = await get(segments, { cookie });
			expect(response.status, segments.join("/")).toBe(404);
		}
	});
});
