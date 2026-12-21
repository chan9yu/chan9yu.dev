import { rehypePlugins, remarkPlugins } from "@dev-blog/mdx/plugins";
import { MDXRemote } from "next-mdx-remote/rsc";

import { MDX_COMPONENTS } from "../constants/mdx-components";

type CustomMdxProps = {
	source: string;
};

export function CustomMdx({ source }: CustomMdxProps) {
	return (
		<MDXRemote
			source={source}
			components={MDX_COMPONENTS}
			options={{
				mdxOptions: {
					remarkPlugins,
					rehypePlugins
				}
			}}
		/>
	);
}
