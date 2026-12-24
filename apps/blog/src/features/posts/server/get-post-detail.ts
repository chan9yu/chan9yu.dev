import { getReadingTimeMinutes } from "@chan9yu/mdx";
import { extractToc } from "@chan9yu/mdx/plugins";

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
