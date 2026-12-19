import * as z from "zod/mini";

import type { MdxModule } from "../../../shared/lib/content";
import { parseEntries, sortByOrder } from "../../../shared/lib/content";

const featuredSchema = z.strictObject({
	name: z.string(),
	order: z.int(),
	featured: z.literal(true),
	description: z.string(),
	status: z.string(),
	stack: z.array(z.string()),
	screenshots: z.array(z.strictObject({ image: z.string(), alt: z.string() }))
});

const otherSchema = z.strictObject({
	name: z.string(),
	order: z.int(),
	featured: z.literal(false),
	description: z.string(),
	link: z.strictObject({ label: z.string(), href: z.string() }),
	tags: z.array(z.string())
});

export type SideProject = z.output<typeof otherSchema>;

const IMAGE_URLS = import.meta.glob<string>("@contents/portfolio/side-projects/*/images/*.png", {
	eager: true,
	import: "default"
});

function findImageUrl(slug: string, image: string) {
	const match = Object.entries(IMAGE_URLS).find(([path]) => path.endsWith(`/side-projects/${slug}/${image}`));
	if (match === undefined) {
		throw new Error(`contents/portfolio/side-projects/${slug}/${image}가 없다`);
	}

	return match[1];
}

const entries = sortByOrder(
	parseEntries(
		import.meta.glob<MdxModule>(
			["@contents/portfolio/side-projects/*/index.mdx", "!@contents/portfolio/side-projects/@*/index.mdx"],
			{ eager: true }
		),
		z.discriminatedUnion("featured", [featuredSchema, otherSchema])
	)
);

const featuredEntries = entries.flatMap(({ slug, frontmatter }) =>
	frontmatter.featured ? [{ slug, frontmatter }] : []
);

function toFeaturedProject() {
	const [entry] = featuredEntries;
	if (entry === undefined || featuredEntries.length > 1) {
		throw new Error(`featured: true인 사이드 프로젝트가 하나여야 하는데 ${featuredEntries.length}개다`);
	}

	const { slug, frontmatter } = entry;
	return {
		...frontmatter,
		screenshots: frontmatter.screenshots.map(({ image, alt }) => ({ src: findImageUrl(slug, image), alt }))
	};
}

export const featuredProject = toFeaturedProject();

export const otherProjects: readonly SideProject[] = entries.flatMap(({ frontmatter }) =>
	frontmatter.featured ? [] : [frontmatter]
);
