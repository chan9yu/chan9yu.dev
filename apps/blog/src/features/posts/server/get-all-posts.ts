import { getReadingTimeMinutes } from "@dev-blog/mdx";
import { listSlugs } from "@dev-blog/mdx/node";

import type { PostSummary } from "@/shared/types/post";

import { sortPostsByDateDescending } from "../utils/sort-posts-by-date-descending.ts";
import { POSTS_DIR } from "./paths.ts";
import { readPost } from "./read-post.ts";

type GetAllPostsOptions = {
	includePrivate?: boolean;
};

export function getAllPosts({ includePrivate = false }: GetAllPostsOptions = {}) {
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
				throw new Error(`[getAllPosts] "${slug}" frontmatter 오류 (STRICT_FRONTMATTER=1): ${message}`, {
					cause: error
				});
			}
			console.warn(`[getAllPosts] "${slug}" 건너뜀: ${message}`);
		}
	}

	return sortPostsByDateDescending(posts);
}
