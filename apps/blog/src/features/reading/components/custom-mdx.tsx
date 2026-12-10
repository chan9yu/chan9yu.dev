import { rehypePlugins, remarkPlugins } from "@dev-blog/mdx/plugins";
import { MDXRemote } from "next-mdx-remote/rsc";

import { Callout } from "./callout";
import { ImageRow } from "./image-row";
import { MdxH1 } from "./mdx-h1";
import { MdxH2 } from "./mdx-h2";
import { MdxH3 } from "./mdx-h3";
import { MdxImage } from "./mdx-image";
import { MdxLink } from "./mdx-link";
import { MdxParagraph } from "./mdx-paragraph";
import { MdxPre } from "./mdx-pre";
import { MdxTable } from "./mdx-table";

const MDX_COMPONENTS = {
	h1: MdxH1,
	h2: MdxH2,
	h3: MdxH3,
	p: MdxParagraph,
	pre: MdxPre,
	img: MdxImage,
	a: MdxLink,
	table: MdxTable,
	Callout,
	Figure: MdxImage,
	ImageRow
} as const;

type CustomMdxProps = {
	source: string;
};

export function CustomMdx({ source }: CustomMdxProps) {
	return (
		<MDXRemote source={source} components={MDX_COMPONENTS} options={{ mdxOptions: { remarkPlugins, rehypePlugins } }} />
	);
}
