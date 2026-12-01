import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getPostViews as GET, recordPostView as POST } from "./post-views";

const { redisStore, fakeRedis } = vi.hoisted(() => {
	const redisStore = new Map<string, number>();

	return {
		redisStore,
		fakeRedis: {
			get: vi.fn(async (key: string) => redisStore.get(key) ?? null),
			incr: vi.fn(async (key: string) => {
				const next = (redisStore.get(key) ?? 0) + 1;
				redisStore.set(key, next);
				return next;
			})
		}
	};
});

vi.mock("@upstash/redis", () => ({
	Redis: { fromEnv: () => fakeRedis }
}));

beforeEach(() => {
	redisStore.clear();
	vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example");
	vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "token");
});

afterEach(() => {
	vi.unstubAllEnvs();
	vi.restoreAllMocks();
});

type PostBody = { type: "json"; data: unknown } | { type: "malformed" };

function buildGetRequest(slug: string | null) {
	const url = slug === null ? "http://localhost/api/views" : `http://localhost/api/views?slug=${slug}`;
	return new NextRequest(url);
}

function buildPostRequest(body: PostBody) {
	const payload = body.type === "malformed" ? "not-json" : JSON.stringify(body.data);
	return new NextRequest("http://localhost/api/views", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: payload
	});
}

describe("GET /api/views", () => {
	it("유효한 slug는 200으로 views 숫자만 돌려준다 (slug 누설 금지)", async () => {
		redisStore.set("views:post:react-19-use", 42);
		const res = await GET(buildGetRequest("react-19-use"));
		expect(res.status).toBe(200);
		expect(await res.json()).toEqual({ views: 42 });
	});

	it("Cache-Control: no-store 헤더 포함", async () => {
		const res = await GET(buildGetRequest("react-19-use"));
		expect(res.headers.get("cache-control") ?? "").toMatch(/no-store/);
	});

	it("slug가 없거나 영문 소문자와 숫자, 하이픈 밖이면 400", async () => {
		for (const slug of [null, "", "invalid%20slug", "React-19"]) {
			const res = await GET(buildGetRequest(slug));
			expect(res.status, String(slug)).toBe(400);
		}
	});
});

describe("조회수를 저장할 수 없을 때", () => {
	it("Redis 설정이 없으면 기록을 건너뛰고 조회수 0을 돌려준다", async () => {
		vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", undefined);
		const slug = "react-19-use";
		redisStore.set(`views:post:${slug}`, 42);
		const response = await POST(buildPostRequest({ type: "json", data: { slug } }));
		expect(response.status).toBe(204);
		expect(redisStore.get(`views:post:${slug}`)).toBe(42);
		const counter = await GET(buildGetRequest(slug));
		expect(await counter.json()).toEqual({ views: 0 });
	});

	it("Redis 요청이 실패해도 POST는 204로 응답하고 GET은 조회수 0을 돌려준다", async () => {
		const error = new Error("Redis unavailable");
		fakeRedis.incr.mockRejectedValueOnce(error);
		fakeRedis.get.mockRejectedValueOnce(error);
		vi.spyOn(console, "warn").mockImplementation(() => {});
		const slug = "react-19-use";
		const response = await POST(buildPostRequest({ type: "json", data: { slug } }));
		expect(response.status).toBe(204);
		const counter = await GET(buildGetRequest(slug));
		expect(counter.status).toBe(200);
		expect(await counter.json()).toEqual({ views: 0 });
	});
});

describe("POST /api/views", () => {
	it("조회수를 한 번 올리고 204와 no-store 헤더를 돌려준다", async () => {
		const res = await POST(buildPostRequest({ type: "json", data: { slug: "react-19-use" } }));
		const counter = await GET(buildGetRequest("react-19-use"));
		expect(await counter.json()).toEqual({ views: 1 });
		expect(res.status).toBe(204);
		expect(res.headers.get("cache-control") ?? "").toMatch(/no-store/);
	});

	it("slug 필드가 없거나 무효하면 400", async () => {
		for (const data of [{}, { slug: "invalid slug" }]) {
			const res = await POST(buildPostRequest({ type: "json", data }));
			expect(res.status, JSON.stringify(data)).toBe(400);
		}
	});

	it("본문이 파싱 실패거나 객체가 아니면 400", async () => {
		const malformed = await POST(buildPostRequest({ type: "malformed" }));
		const primitive = await POST(buildPostRequest({ type: "json", data: "just-a-string" }));

		expect(malformed.status).toBe(400);
		expect(primitive.status).toBe(400);
	});
});
