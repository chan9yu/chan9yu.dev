import type { MDXContent } from "mdx/types";
import * as z from "zod/mini";

import type { MdxModule } from "../../../shared/lib/content";
import { parseEntries, sortByOrder } from "../../../shared/lib/content";
import type { ProductSlug } from "./products";
import { PRODUCT_SLUGS } from "./products";

export interface SectionHeading {
	id: string;
	title: string;
}

interface ProjectModule extends MdxModule {
	sections: readonly SectionHeading[];
}

const projectSchema = z.strictObject({
	name: z.string(),
	order: z.int(),
	product: z.enum(PRODUCT_SLUGS),
	result: z.string(),
	featured: z.boolean(),
	headline: z.optional(z.string()),
	readmeLine: z.optional(z.string()),
	onHomeWidget: z.optional(z.boolean()),
	writeup: z.optional(
		z.strictObject({
			productDetail: z.string(),
			role: z.string(),
			stack: z.array(z.string()),
			measures: z.array(z.string()),
			summary: z.string()
		})
	)
});

export type Project = z.output<typeof projectSchema> & {
	slug: string;
	Body: MDXContent;
	sections: readonly SectionHeading[];
};

const entries = parseEntries(
	import.meta.glob<ProjectModule>(
		["@contents/portfolio/projects/*/index.mdx", "!@contents/portfolio/projects/@*/index.mdx"],
		{ eager: true }
	),
	projectSchema
);

export const PROJECTS: readonly Project[] = sortByOrder(entries).map(({ slug, frontmatter, module }) => ({
	...frontmatter,
	slug,
	Body: module.default,
	sections: module.sections
}));

export const PROJECTS_BY_PRODUCT: Record<ProductSlug, readonly Project[]> = {
	remotevs: PROJECTS.filter((project) => project.product === "remotevs"),
	"remote-view": PROJECTS.filter((project) => project.product === "remote-view")
};

export function toProjectPath(project: Project) {
	return `/work/${project.product}/${project.slug}`;
}

export function toProjectFileName(project: Project) {
	return `${project.name}.md`;
}

export function toProjectDocTitle(project: Project) {
	return project.headline ?? project.name;
}

export function findProject(product: string | undefined, slug: string | undefined) {
	return PROJECTS.find((project) => project.product === product && project.slug === slug);
}
