import * as z from "zod/mini";

import { parseEntries, sortByOrder } from "../../../shared/lib/content";
import { documentMedia } from "../../../shared/lib/document-media";
import type { ProjectDocument, ProjectModule } from "../../../shared/types/project-document";

const sideProjectSchema = z.strictObject({
	name: z.string(),
	order: z.int(),
	featured: z.boolean(),
	headline: z.optional(z.string()),
	description: z.string(),
	keywords: z.optional(z.array(z.string().check(z.regex(/\S/)))),
	period: z.optional(z.string()),
	team: z.optional(z.string()),
	role: z.optional(z.string()),
	status: z.optional(z.string()),
	stack: z.array(z.string()),
	links: z.array(
		z.strictObject({ label: z.string(), href: z.union([z.literal("/"), z.url({ protocol: /^https?$/ })]) })
	),
	screenshotKind: z.enum(["phone", "screen"]),
	screenshots: z.array(z.strictObject({ image: z.string(), alt: z.string() })).check(z.maxLength(4)),
	highlights: z.optional(z.array(z.strictObject({ figure: z.string(), caption: z.string() })).check(z.maxLength(3))),
	summary: z.optional(z.string())
});

export type SideProject = z.output<typeof sideProjectSchema> & ProjectDocument;

const entries = sortByOrder(
	parseEntries(
		import.meta.glob<ProjectModule>(
			["@contents/portfolio/side-projects/*/index.mdx", "!@contents/portfolio/side-projects/@*/index.mdx"],
			{ eager: true }
		),
		sideProjectSchema
	)
);

export const SIDE_PROJECTS: readonly SideProject[] = entries
	.toSorted((a, b) => Number(b.frontmatter.featured) - Number(a.frontmatter.featured))
	.map(({ slug, frontmatter, module }) => {
		const folder = `side-projects/${slug}`;
		const media = documentMedia(folder);
		return {
			...frontmatter,
			slug,
			folder,
			path: `/side/${slug}`,
			Body: module.default,
			sections: module.sections,
			screenshots: frontmatter.screenshots.map(({ image, alt }) => ({ image: media.image(image), alt }))
		};
	});

export function findSideProject(slug: string | undefined) {
	return SIDE_PROJECTS.find((project) => project.slug === slug);
}
