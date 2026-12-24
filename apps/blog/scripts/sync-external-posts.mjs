import { readFile, writeFile } from "node:fs/promises";

import { JSDOM } from "jsdom";
import { z } from "zod";

import { ExternalPostSchema } from "../src/shared/types/frontmatter.ts";

const EXTERNAL_POSTS_FILE = new URL("../../../contents/blog/external-posts.json", import.meta.url);
const REQUEST_TIMEOUT_MS = 15_000;

const ExternalPostInputsSchema = z.array(z.looseObject({ slug: z.string().min(1), url: z.httpUrl() }));
const PublishedTimeSchema = z.iso.datetime({ offset: true });

function getMetaContent(head, property) {
	return head.querySelector(`meta[property="${property}"]`)?.getAttribute("content");
}

function getRequiredMetaContent(head, property) {
	const value = getMetaContent(head, property);
	if (!value?.trim()) throw new Error(`${property} 값이 없습니다.`);

	return value;
}

function extractPostMetadata(html) {
	const { window } = new JSDOM(html);

	try {
		const { head } = window.document;
		const date = getRequiredMetaContent(head, "article:published_time");
		if (!PublishedTimeSchema.safeParse(date).success) {
			throw new Error(`article:published_time 값이 올바르지 않습니다. ${date}`);
		}

		return {
			title: getRequiredMetaContent(head, "og:title"),
			description: getRequiredMetaContent(head, "og:description"),
			thumbnail: getMetaContent(head, "og:image")?.trim() || null,
			date
		};
	} finally {
		window.close();
	}
}

async function syncExternalPost(post) {
	try {
		const response = await fetch(post.url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
		if (!response.ok) throw new Error(`HTTP ${response.status}`);

		const metadata = extractPostMetadata(await response.text());
		const updatedPost = { ...post, ...metadata };
		ExternalPostSchema.parse(updatedPost);
		return updatedPost;
	} catch (cause) {
		throw new Error(`외부 글 동기화에 실패했습니다. ${post.url}`, { cause });
	}
}

async function syncExternalPosts() {
	const postsJson = await readFile(EXTERNAL_POSTS_FILE, "utf8");
	const posts = ExternalPostInputsSchema.parse(JSON.parse(postsJson));
	const updatedPosts = [];

	for (const post of posts) {
		updatedPosts.push(await syncExternalPost(post));
	}

	await writeFile(EXTERNAL_POSTS_FILE, JSON.stringify(updatedPosts, null, 2) + "\n");
	console.log(`외부 글 ${updatedPosts.length}편을 동기화했습니다.`);
}

if (import.meta.main) {
	await syncExternalPosts();
}
