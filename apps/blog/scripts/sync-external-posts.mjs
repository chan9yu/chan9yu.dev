import { readFile, writeFile } from "node:fs/promises";

import { JSDOM } from "jsdom";
import { z } from "zod";

const postsFile = new URL("../../../contents/external-posts.json", import.meta.url);

export function extractMetadata(html) {
	const { window } = new JSDOM(html);
	try {
		const content = (property) =>
			window.document.head.querySelector(`meta[property="${property}"]`)?.getAttribute("content");

		function required(property) {
			const value = content(property);
			if (!value?.trim()) throw new Error(`${property} 값이 없습니다.`);
			return value;
		}

		const published = required("article:published_time");
		if (!z.iso.datetime({ offset: true }).safeParse(published).success) {
			throw new Error(`article:published_time 값이 올바르지 않습니다. ${published}`);
		}

		return {
			title: required("og:title"),
			description: required("og:description"),
			thumbnail: content("og:image")?.trim() || null,
			date: published
		};
	} finally {
		window.close();
	}
}

async function syncExternalPosts() {
	const posts = z
		.array(z.looseObject({ slug: z.string().min(1), url: z.httpUrl() }))
		.parse(JSON.parse(await readFile(postsFile, "utf8")));
	for (const post of posts) {
		try {
			const response = await fetch(post.url, { signal: AbortSignal.timeout(15000) });
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			Object.assign(post, extractMetadata(await response.text()));
		} catch (cause) {
			throw new Error(`외부 글 동기화에 실패했습니다. ${post.url}`, { cause });
		}
	}
	await writeFile(postsFile, JSON.stringify(posts, null, 2) + "\n");
	console.log(`외부 글 ${posts.length}편을 동기화했습니다.`);
}

if (import.meta.main) await syncExternalPosts();
