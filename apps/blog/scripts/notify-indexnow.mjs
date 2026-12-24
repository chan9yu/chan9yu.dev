import { readFileSync } from "node:fs";
import { join } from "node:path";

import { listSlugs, readFrontmatter } from "@dev-blog/mdx/node";

const POSTS_DIR = "../../contents/blog/posts";
const PUBLIC_DIR = "public";
const INDEXNOW_KEY = "6bac183b5f6519f851dec941bff4131bc5e72a4ecc691a83491f0e39b4a18182";
const INDEXNOW_ENDPOINT = "https://searchadvisor.naver.com/indexnow";
const RECENT_POST_WINDOW_DAYS = 7;
const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;
const DEFAULT_SITE_URL = "https://chan9yu.dev";

function readIndexNowKey() {
	const keyPath = join(PUBLIC_DIR, `${INDEXNOW_KEY}.txt`);
	const content = readFileSync(keyPath, "utf8").trim();

	if (content !== INDEXNOW_KEY) {
		throw new Error(`${keyPath}의 내용이 INDEXNOW_KEY 상수와 다르다. 검색 엔진이 소유 확인에 실패한다`);
	}

	return INDEXNOW_KEY;
}

function getSiteUrl() {
	const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
	return (configuredUrl || DEFAULT_SITE_URL).replace(/\/+$/, "");
}

function isRecentPublicPost({ filePath, frontmatter }, cutoffMs) {
	if (frontmatter.private === true) return false;

	const date = frontmatter.updated ?? frontmatter.date;
	const timestampMs = Date.parse(date);
	if (Number.isNaN(timestampMs)) {
		throw new Error(`${filePath}의 날짜 "${date}"를 읽을 수 없다`);
	}

	return timestampMs >= cutoffMs;
}

function getRecentPostUrls(siteUrl) {
	const cutoffMs = Date.now() - RECENT_POST_WINDOW_DAYS * MILLISECONDS_PER_DAY;

	return listSlugs(POSTS_DIR)
		.map((slug) => {
			const filePath = join(POSTS_DIR, slug, "index.mdx");
			return { slug, filePath, frontmatter: readFrontmatter(filePath) };
		})
		.filter((post) => isRecentPublicPost(post, cutoffMs))
		.map(({ slug }) => `${siteUrl}/posts/${slug}`)
		.sort();
}

async function sendIndexNowRequest(siteUrl, key, postUrls) {
	const urlList = [siteUrl, `${siteUrl}/posts`, ...postUrls];
	const payload = {
		host: new URL(siteUrl).hostname,
		key,
		keyLocation: `${siteUrl}/${key}.txt`,
		urlList
	};

	try {
		const response = await fetch(INDEXNOW_ENDPOINT, {
			method: "POST",
			headers: { "Content-Type": "application/json; charset=utf-8" },
			body: JSON.stringify(payload)
		});

		if (!response.ok) {
			console.warn(
				`[indexnow] 알림 실패: ${response.status} ${response.statusText}. URL ${urlList.length}개를 못 보냈다`
			);
			return;
		}

		console.log(`[indexnow] 알림 성공: ${response.status}. URL ${urlList.length}개를 보냈다`);
	} catch (error) {
		console.warn(`[indexnow] 알림 실패: 네트워크 오류. URL ${urlList.length}개를 못 보냈다`, error);
	}
}

async function notifyIndexNow() {
	const key = readIndexNowKey();
	const siteUrl = getSiteUrl();
	const postUrls = getRecentPostUrls(siteUrl);

	console.log(`[indexnow] 최근 ${RECENT_POST_WINDOW_DAYS}일 안에 발행하거나 고친 공개 글 ${postUrls.length}개`);

	if (process.env.VERCEL_ENV !== "production") {
		console.log(`[indexnow] 건너뜀(비프로덕션). VERCEL_ENV=${process.env.VERCEL_ENV ?? "없음"}`);
		return;
	}

	if (postUrls.length === 0) {
		console.log("[indexnow] 보낼 URL 없음");
		return;
	}

	await sendIndexNowRequest(siteUrl, key, postUrls);
}

if (import.meta.main) {
	await notifyIndexNow();
}
