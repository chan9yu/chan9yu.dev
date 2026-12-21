import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { parseFrontmatter } from "@dev-blog/mdx";
import { z } from "zod";

import { ExternalPostSchema } from "../../../shared/types/frontmatter.ts";
import { EXTERNAL_POSTS_FILE, POSTS_DIR } from "./paths.ts";

export function readExternalPosts() {
	const data: unknown = JSON.parse(readFileSync(EXTERNAL_POSTS_FILE, "utf-8"));
	const posts = parseFrontmatter(z.array(ExternalPostSchema), data, EXTERNAL_POSTS_FILE);

	const slugs = new Set<string>();
	for (const { slug } of posts) {
		if (slugs.has(slug)) {
			throw new Error(`${EXTERNAL_POSTS_FILE}에 slug "${slug}"가 두 번 있다`);
		}

		if (existsSync(join(POSTS_DIR, slug))) {
			throw new Error(`${EXTERNAL_POSTS_FILE}의 slug "${slug}"가 블로그 글 폴더와 겹친다`);
		}

		slugs.add(slug);
	}

	return posts;
}
