import "server-only";

import { Redis } from "@upstash/redis";

export function postViewsKey(slug: string) {
	return `views:post:${slug}`;
}

export function hasRedisCredentials() {
	return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}

let client: Redis | null = null;

export function getRedis() {
	if (!client) {
		client = Redis.fromEnv();
	}

	return client;
}
