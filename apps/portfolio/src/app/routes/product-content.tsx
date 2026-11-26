import { ProductPage } from "../../features/work/components/product-page";
import { findProduct } from "../../features/work/content/products";
import type { AppContentProps } from "../../shared/types/app";

export default function ProductContent({ params }: AppContentProps) {
	const product = findProduct(params.product);
	if (product === undefined) {
		throw new Error(`제품 ${params.product}가 제품 목록에 없다`);
	}

	return <ProductPage key={product.slug} product={product} />;
}
