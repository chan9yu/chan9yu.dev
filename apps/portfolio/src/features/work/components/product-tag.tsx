import { Tag } from "../../../shared/components/doc/tag";
import type { ProductSlug } from "../content/products";
import { PRODUCT_BY_SLUG } from "../content/products";

type ProductTagProps = {
	slug: ProductSlug;
};

export function ProductTag({ slug }: ProductTagProps) {
	return <Tag tone={slug === "remotevs" ? "accent" : "gray"}>{PRODUCT_BY_SLUG[slug].name}</Tag>;
}
