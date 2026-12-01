import { rehypePlugins, remarkPlugins } from "@dev-blog/mdx/plugins";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Children, type ComponentProps, isValidElement } from "react";

import { Callout } from "./callout";
import { ImageRow } from "./image-row";
import { MdxHeading } from "./mdx-heading";
import { MdxImage } from "./mdx-image";
import { MdxLink } from "./mdx-link";
import { MdxPre } from "./mdx-pre";
import { MdxTable } from "./mdx-table";

type CustomMDXProps = {
	source: string;
};

type MdxH1Props = ComponentProps<"h1">;

function MdxH1(props: MdxH1Props) {
	return <MdxHeading level={2} {...props} />;
}

type MdxH2Props = ComponentProps<"h2">;

function MdxH2(props: MdxH2Props) {
	return <MdxHeading level={3} {...props} />;
}

type MdxH3Props = ComponentProps<"h3">;

function MdxH3(props: MdxH3Props) {
	return <MdxHeading level={4} {...props} />;
}

type MdxPProps = ComponentProps<"p">;

function MdxP({ children, ...props }: MdxPProps) {
	const hasBlockChild = Children.toArray(children).some((child) => isValidElement(child) && child.type === MdxImage);
	if (hasBlockChild) {
		return <>{children}</>;
	}
	return <p {...props}>{children}</p>;
}

const MDX_COMPONENTS = {
	h1: MdxH1,
	h2: MdxH2,
	h3: MdxH3,
	p: MdxP,
	pre: MdxPre,
	img: MdxImage,
	a: MdxLink,
	table: MdxTable,
	Callout,
	Figure: MdxImage,
	ImageRow
} as const;

export function CustomMDX({ source }: CustomMDXProps) {
	return (
		<MDXRemote source={source} components={MDX_COMPONENTS} options={{ mdxOptions: { remarkPlugins, rehypePlugins } }} />
	);
}
