import * as z from "zod/mini";

import { parseEntries, sortByOrder } from "../../../shared/lib/content";
import type { ProjectDocument, ProjectModule } from "../../../shared/types/project-document";
import type { ProductSlug } from "./products";
import { PRODUCT_SLUGS } from "./products";

const topicSchema = z.enum(["realtime", "performance", "workflow"]);

export const PROJECT_TOPICS = {
	realtime: "실시간 통신과 미디어",
	performance: "성능과 데이터",
	workflow: "개발 환경과 협업"
} satisfies Record<z.output<typeof topicSchema>, string>;

const projectSchema = z.strictObject({
	name: z.string(),
	order: z.int(),
	product: z.enum(PRODUCT_SLUGS),
	topic: topicSchema,
	keywords: z.optional(z.array(z.string().check(z.regex(/\S/)))),
	result: z.string(),
	featured: z.boolean(),
	headline: z.optional(z.string()),
	readmeLine: z.optional(z.string()),
	onHomeWidget: z.optional(z.boolean()),
	writeup: z.optional(
		z.strictObject({
			productDetail: z.string(),
			role: z.string(),
			period: z.optional(z.string()),
			contribution: z.optional(z.string()),
			stack: z.array(z.string()),
			measures: z.array(z.string()),
			summary: z.string()
		})
	)
});

export type Project = z.output<typeof projectSchema> & ProjectDocument;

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
	folder: `projects/${slug}`,
	path: `/work/${frontmatter.product}/${slug}`,
	Body: module.default,
	sections: module.sections
}));

export const PROJECTS_BY_PRODUCT: Record<ProductSlug, readonly Project[]> = {
	remotevs: PROJECTS.filter((project) => project.product === "remotevs"),
	"remote-view": PROJECTS.filter((project) => project.product === "remote-view")
};

export function toProjectFileName(project: Project) {
	return `${project.name}.md`;
}

export function findProject(product: string | undefined, slug: string | undefined) {
	return PROJECTS.find((project) => project.product === product && project.slug === slug);
}
