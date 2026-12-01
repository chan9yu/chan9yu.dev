import { join } from "node:path";

import { readMdxFile } from "@dev-blog/mdx/node";

import { PostFrontmatterSchema } from "../../../shared/types/frontmatter.ts";
import { POSTS_DIR } from "./paths.ts";

export function readPost(slug: string) {
	const filePath = join(POSTS_DIR, slug, "index.mdx");
	const post = readMdxFile(filePath, PostFrontmatterSchema);

	if (post.frontmatter.slug !== slug) {
		throw new Error(`${filePath}의 slug "${post.frontmatter.slug}"가 폴더 이름 "${slug}"과 다르다`);
	}

	return post;
}
