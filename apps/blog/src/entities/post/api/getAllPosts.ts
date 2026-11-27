import { getReadingTimeMinutes } from "@dev-blog/mdx";
import { listSlugs } from "@dev-blog/mdx/node";

import { sortPostsByDateDescending } from "../lib/sortPostsByDateDescending";
import type { PostSummary } from "../model/post";
import { POSTS_DIR } from "./paths";
import { readPost } from "./readPost";

type GetAllPostsOptions = {
	includePrivate?: boolean;
};

export function getAllPosts(options: GetAllPostsOptions = {}) {
	const { includePrivate = false } = options;
	const strict = process.env.STRICT_FRONTMATTER === "1";

	const posts: PostSummary[] = [];

	for (const slug of listSlugs(POSTS_DIR)) {
		try {
			const { frontmatter, body } = readPost(slug);

			if (!includePrivate && frontmatter.private) continue;

			posts.push({ ...frontmatter, readingTimeMinutes: getReadingTimeMinutes(body) });
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			if (strict) {
				throw new Error(`[getAllPosts] "${slug}" frontmatter 오류 (STRICT_FRONTMATTER=1): ${message}`);
			}
			console.warn(`[getAllPosts] "${slug}" 건너뜀: ${message}`);
		}
	}

	return sortPostsByDateDescending(posts);
}
