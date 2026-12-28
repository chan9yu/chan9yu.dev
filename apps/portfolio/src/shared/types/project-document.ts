import type { MDXContent } from "mdx/types";

import type { MdxModule } from "../lib/content";

export type SectionHeading = {
	id: string;
	title: string;
};

export type ProjectModule = MdxModule & {
	sections: readonly SectionHeading[];
};

export type ProjectDocument = {
	name: string;
	headline?: string | undefined;
	slug: string;
	folder: string;
	path: string;
	Body: MDXContent;
	sections: readonly SectionHeading[];
};
