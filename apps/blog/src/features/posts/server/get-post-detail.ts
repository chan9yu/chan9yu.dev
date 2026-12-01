import { getReadingTimeMinutes } from "@dev-blog/mdx";
import { extractToc } from "@dev-blog/mdx/plugins";

import { readPost } from "./read-post";

export function getPostDetail(slug: string) {
	try {
		const { frontmatter, body } = readPost(slug);

		return {
			...frontmatter,
			readingTimeMinutes: getReadingTimeMinutes(body),
			contentMdx: body,
			toc: extractToc(body)
		};
	} catch (error) {
		console.warn(`[getPostDetail] "${slug}" 실패: ${error instanceof Error ? error.message : String(error)}`);
		return null;
	}
}
