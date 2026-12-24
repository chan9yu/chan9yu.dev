import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import type { NextRequest } from "next/server";

import { getRedis, hasRedisCredentials } from "@/shared/lib/redis";

export const SESSION_COOKIE = "portfolio_session";
const MAX_FAILED_ATTEMPTS = 5;
const BLOCK_SECONDS = 10 * 60;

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

export function isUnlocked(request: NextRequest) {
	const cookie = request.cookies.get(SESSION_COOKIE)?.value;
	return cookie !== undefined && matches(cookie, sessionToken(readPassword()));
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

export async function verifyPassword(request: NextRequest) {
	const password = readPassword();
	if (!hasRedisCredentials()) {
		throw new Error("[portfolio] UPSTASH_REDIS_REST_URL과 UPSTASH_REDIS_REST_TOKEN이 없어 틀린 횟수를 셀 수 없다");
	}

	const submitted = await readSubmittedPassword(request);
	if (submitted === null) {
		return {
			status: "invalid"
		} as const;
	}

	const redis = getRedis();
	const key = failedAttemptsKey(request);
	const attempt = await redis.incr(key);
	if (attempt === 1) {
		await redis.expire(key, BLOCK_SECONDS);
	}

	if (attempt > MAX_FAILED_ATTEMPTS) {
		return {
			status: "blocked"
		} as const;
	}

	if (!matches(submitted, password)) {
		if (attempt < MAX_FAILED_ATTEMPTS) {
			return {
				status: "wrong"
			} as const;
		}

		await redis.expire(key, BLOCK_SECONDS);

		return {
			status: "blocked"
		} as const;
	}

	await redis.del(key);

	return {
		status: "unlocked",
		token: sessionToken(password)
	} as const;
}
