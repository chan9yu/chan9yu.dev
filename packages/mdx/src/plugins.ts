import type { RehypeShikiOptions } from "@shikijs/rehype";
import rehypeShiki from "@shikijs/rehype";
import { headingRank } from "hast-util-heading-rank";
import { toString } from "hast-util-to-string";
import rehypeSlug from "rehype-slug";
import remarkBreaks from "remark-breaks";
import remarkCjkFriendly from "remark-cjk-friendly";
import remarkCjkFriendlyGfmStrikethrough from "remark-cjk-friendly-gfm-strikethrough";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import type { PluggableList } from "unified";
import { unified } from "unified";
import { visit } from "unist-util-visit";

export type TocItem = {
	id: string;
	level: 1 | 2 | 3;
	text: string;
};

const SHIKI_OPTIONS = {
	themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
	langs: [
		"javascript",
		"typescript",
		"jsx",
		"tsx",
		"bash",
		"sh",
		"shell",
		"json",
		"yaml",
		"html",
		"css",
		"markdown",
		"python",
		"sql"
	],
	defaultColor: false
} satisfies RehypeShikiOptions;

// 취소선 플러그인은 remark-gfm 뒤에 와야 동작한다
export const remarkPlugins: PluggableList = [
	remarkGfm,
	remarkCjkFriendly,
	remarkCjkFriendlyGfmStrikethrough,
	remarkBreaks
];

export const rehypePlugins: PluggableList = [rehypeSlug, [rehypeShiki, SHIKI_OPTIONS]];

const tocProcessor = unified()
	.use(remarkParse)
	.use(remarkMdx)
	.use(remarkPlugins)
	// 렌더링할 때처럼 MDX 식이 제목 글자에 섞이지 않도록 hast로 그대로 넘긴다
	.use(remarkRehype, {
		passThrough: ["mdxFlowExpression", "mdxJsxFlowElement", "mdxJsxTextElement", "mdxTextExpression", "mdxjsEsm"]
	})
	.use(rehypeSlug);

export function extractToc(body: string) {
	const tree = tocProcessor.runSync(tocProcessor.parse(body));
	const toc: TocItem[] = [];

	visit(tree, "element", (node) => {
		const level = headingRank(node);
		const isTocLevel = level === 1 || level === 2 || level === 3;
		// remark-gfm이 각주 목록에 붙이는 제목은 본문에 없어서 원문 위치가 없다
		if (isTocLevel && node.position) {
			toc.push({ id: String(node.properties.id), level, text: toString(node) });
		}
	});

	return toc;
}
