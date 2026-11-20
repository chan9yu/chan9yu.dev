import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { type NextRequest, NextResponse } from "next/server";

import { getRedis, hasRedisCredentials } from "@/shared/lib/redis";

type PortfolioRouteContext = { params: Promise<{ path?: string[] }> };
type UnlockStatus = "unlocked" | "wrong" | "blocked";

const SESSION_COOKIE = "portfolio_session";
const LOCK_SEGMENT = "_lock";
const PASSWORD_PARAM = "password";
const MAX_FAILED_ATTEMPTS = 5;
const BLOCK_SECONDS = 10 * 60;
const MISSING_FILE_CODES = new Set(["ENOENT", "ENOTDIR", "EISDIR"]);

const BASE_HEADERS = { "x-robots-tag": "noindex, nofollow" } as const;
const NO_STORE_HEADERS = { ...BASE_HEADERS, "cache-control": "private, no-store" } as const;
const REVALIDATE_HEADERS = { ...BASE_HEADERS, "cache-control": "private, no-cache" } as const;

const CONTENT_TYPES: Record<string, string> = {
	".html": "text/html; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".svg": "image/svg+xml",
	".png": "image/png",
	".jpg": "image/jpeg",
	".webp": "image/webp",
	".avif": "image/avif",
	".ico": "image/x-icon",
	".woff2": "font/woff2",
	".pdf": "application/pdf"
};

function portfolioDist(...segments: string[]) {
	return path.join(process.cwd(), "..", "portfolio", "dist", ...segments);
}

function lockDist(...segments: string[]) {
	return path.join(process.cwd(), "..", "portfolio-lock", "dist", ...segments);
}

function readPassword() {
	const password = process.env.PORTFOLIO_PASSWORD;
	if (!password) {
		throw new Error("[portfolio] PORTFOLIO_PASSWORD 환경 변수가 없다");
	}

	return password;
}

function sessionToken(password: string) {
	return createHmac("sha256", password).update("portfolio-session").digest("base64url");
}

function matches(candidate: string, expected: string) {
	const left = createHash("sha256").update(candidate).digest();
	const right = createHash("sha256").update(expected).digest();

	return timingSafeEqual(left, right);
}

function isUnlocked(request: NextRequest) {
	const cookie = request.cookies.get(SESSION_COOKIE)?.value;

	return cookie !== undefined && matches(cookie, sessionToken(readPassword()));
}

function isSafeSegment(segment: string) {
	return segment !== "" && segment !== "." && segment !== ".." && !/[/\\\0]/.test(segment);
}

function isFileRequest(segments: readonly string[]) {
	const last = segments.at(-1);

	return last !== undefined && last.includes(".");
}

function isMissingFile(error: unknown) {
	return error instanceof Error && "code" in error && MISSING_FILE_CODES.has(String(error.code));
}

async function readFileIfExists(filePath: string) {
	try {
		return await readFile(filePath);
	} catch (error) {
		if (isMissingFile(error)) return null;
		throw error;
	}
}

function contentTypeOf(filePath: string) {
	const contentType = CONTENT_TYPES[path.extname(filePath)];
	if (contentType === undefined) {
		console.warn(
			`[portfolio] ${path.basename(filePath)}에 맞는 Content-Type이 없어 application/octet-stream으로 보낸다`
		);
		return "application/octet-stream";
	}

	return contentType;
}

function entityTag(body: Uint8Array) {
	return `"${createHash("sha256").update(body).digest("base64url")}"`;
}

function matchesEntityTag(request: NextRequest, etag: string) {
	const ifNoneMatch = request.headers.get("if-none-match");
	if (ifNoneMatch === null) return false;

	return ifNoneMatch.split(",").some((value) => {
		const candidate = value.trim();
		return candidate === "*" || candidate.replace(/^W\//, "") === etag;
	});
}

function fileResponse(request: NextRequest, filePath: string, body: Uint8Array, status: number) {
	const etag = entityTag(body);
	if (status === 200 && matchesEntityTag(request, etag)) {
		return new Response(null, { status: 304, headers: { ...REVALIDATE_HEADERS, etag } });
	}

	return new Response(new Uint8Array(body), {
		status,
		headers: { ...REVALIDATE_HEADERS, etag, "content-type": contentTypeOf(filePath) }
	});
}

async function serveFile(request: NextRequest, root: string, segments: readonly string[]) {
	const filePath = path.join(root, ...segments);
	const body = await readFileIfExists(filePath);
	if (body === null) {
		return new Response(null, { status: 404, headers: NO_STORE_HEADERS });
	}

	return fileResponse(request, filePath, body, 200);
}

async function serveHtml(request: NextRequest, filePath: string, status: number) {
	return fileResponse(request, filePath, await readFile(filePath), status);
}

export async function getPortfolio(request: NextRequest, { params }: PortfolioRouteContext) {
	const segments = (await params).path ?? [];
	if (!segments.every(isSafeSegment)) {
		return new Response(null, { status: 404, headers: NO_STORE_HEADERS });
	}

	if (segments[0] === LOCK_SEGMENT) {
		return serveFile(request, lockDist(), segments.slice(1));
	}

	const fileRequest = isFileRequest(segments);

	if (!isUnlocked(request)) {
		return fileRequest
			? new Response(null, { status: 401, headers: NO_STORE_HEADERS })
			: serveHtml(request, lockDist("index.html"), 401);
	}

	if (fileRequest) {
		return serveFile(request, portfolioDist(), segments);
	}

	if (request.nextUrl.searchParams.has(PASSWORD_PARAM)) {
		const withoutPassword = request.nextUrl.clone();
		withoutPassword.searchParams.delete(PASSWORD_PARAM);
		return NextResponse.redirect(withoutPassword, { status: 303, headers: NO_STORE_HEADERS });
	}

	return serveHtml(request, portfolioDist("index.html"), 200);
}

function failedAttemptsKey(request: NextRequest) {
	const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
	if (!ip) {
		throw new Error("[portfolio] x-forwarded-for 헤더가 없어 틀린 횟수를 셀 곳을 정할 수 없다");
	}

	return `portfolio:unlock:failed:${ip}`;
}

async function readSubmittedPassword(request: NextRequest) {
	const body: unknown = await request.json().catch(() => null);
	if (body === null || typeof body !== "object" || !("password" in body) || typeof body.password !== "string") {
		return null;
	}

	return body.password;
}

function unlockResponse(status: UnlockStatus, code: number) {
	return NextResponse.json({ status }, { status: code, headers: NO_STORE_HEADERS });
}

export async function unlockPortfolio(request: NextRequest) {
	const password = readPassword();
	if (!hasRedisCredentials()) {
		throw new Error("[portfolio] UPSTASH_REDIS_REST_URL과 UPSTASH_REDIS_REST_TOKEN이 없어 틀린 횟수를 셀 수 없다");
	}

	const submitted = await readSubmittedPassword(request);
	if (submitted === null) {
		return NextResponse.json({ error: "invalid body" }, { status: 400, headers: NO_STORE_HEADERS });
	}

	const redis = getRedis();
	const key = failedAttemptsKey(request);
	const attempt = await redis.incr(key);
	if (attempt === 1) {
		await redis.expire(key, BLOCK_SECONDS);
	}

	if (attempt > MAX_FAILED_ATTEMPTS) {
		return unlockResponse("blocked", 429);
	}

	if (!matches(submitted, password)) {
		if (attempt < MAX_FAILED_ATTEMPTS) {
			return unlockResponse("wrong", 401);
		}

		await redis.expire(key, BLOCK_SECONDS);
		return unlockResponse("blocked", 429);
	}

	await redis.del(key);
	const response = unlockResponse("unlocked", 200);
	response.cookies.set({
		name: SESSION_COOKIE,
		value: sessionToken(password),
		httpOnly: true,
		secure: request.nextUrl.protocol === "https:",
		sameSite: "lax",
		path: "/portfolio"
	});

	return response;
}
