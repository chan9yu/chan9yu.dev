import type { MDXContent } from "mdx/types";
import * as z from "zod/mini";

import type { MdxModule } from "../../../shared/lib/content";
import { parseEntries, sortByOrder } from "../../../shared/lib/content";
import { documentMedia } from "../../../shared/lib/document-media";

export const PRODUCT_SLUGS = ["remotevs", "remote-view"] as const;

export type ProductSlug = (typeof PRODUCT_SLUGS)[number];

const PRODUCT_ICONS = {
	remotevs: "folder-remotevs",
	"remote-view": "folder-remote-view"
} as const satisfies Record<ProductSlug, string>;

const productSchema = z.strictObject({
	name: z.string(),
	order: z.int(),
	service: z.string(),
	summary: z.string(),
	period: z.string(),
	role: z.string(),
	stack: z.array(z.string()),
	site: z.strictObject({ label: z.string(), href: z.url() }),
	highlight: z.strictObject({ figure: z.string(), caption: z.string() }),
	story: z.strictObject({
		title: z.string(),
		milestones: z.array(z.strictObject({ key: z.string(), text: z.string() }))
	}),
	demos: z.optional(
		z.array(z.strictObject({ title: z.string(), video: z.string(), poster: z.string(), caption: z.string() }))
	),
	screens: z.array(z.strictObject({ image: z.string(), caption: z.string() })),
	news: z.array(z.strictObject({ href: z.url(), title: z.string(), source: z.string(), date: z.string() }))
});

export type ProductMilestone = z.output<typeof productSchema>["story"]["milestones"][number];

export type Product = z.output<typeof productSchema> & {
	slug: ProductSlug;
	icon: (typeof PRODUCT_ICONS)[ProductSlug];
	Intro: MDXContent;
};

function toProductSlug(slug: string): ProductSlug {
	const productSlug = PRODUCT_SLUGS.find((candidate) => candidate === slug);
	if (productSlug === undefined) {
		throw new Error(`제품 폴더 ${slug}는 ${PRODUCT_SLUGS.join(", ")} 가운데 하나여야 한다`);
	}

	return productSlug;
}

const entries = parseEntries(
	import.meta.glob<MdxModule>(
		["@contents/portfolio/products/*/index.mdx", "!@contents/portfolio/products/@*/index.mdx"],
		{ eager: true }
	),
	productSchema
);

export const PRODUCTS: readonly Product[] = sortByOrder(entries).map(({ slug, frontmatter, module }) => {
	const productSlug = toProductSlug(slug);
	const media = documentMedia(`products/${slug}`);

	return {
		...frontmatter,
		demos: frontmatter.demos?.map(({ title, video, poster, caption }) => ({
			title,
			video: media.video(video),
			poster: media.image(poster),
			caption
		})),
		screens: frontmatter.screens.map(({ image, caption }) => ({ image: media.image(image), caption })),
		slug: productSlug,
		icon: PRODUCT_ICONS[productSlug],
		Intro: module.default
	};
});

function getProduct(slug: ProductSlug) {
	const product = findProduct(slug);
	if (product === undefined) {
		throw new Error(`contents/portfolio/products/${slug}/index.mdx가 없다`);
	}

	return product;
}

export const REMOTE_VS = getProduct("remotevs");
export const REMOTE_VIEW = getProduct("remote-view");

export const PRODUCT_BY_SLUG: Record<ProductSlug, Product> = {
	remotevs: REMOTE_VS,
	"remote-view": REMOTE_VIEW
};

export function findProduct(slug: string | undefined) {
	return PRODUCTS.find((product) => product.slug === slug);
}

export function toProductPath(product: Product) {
	return `/work/${product.slug}`;
}
