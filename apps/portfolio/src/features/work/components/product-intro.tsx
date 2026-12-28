import { Fragment } from "react";

import type { Product } from "../content/products";
import { Demos } from "./demos";

type ProductIntroProps = {
	product: Product;
};

export function ProductIntro({ product }: ProductIntroProps) {
	return (
		<div className="flex flex-col gap-4">
			{product.demos && <Demos demos={product.demos} />}
			<p className="text-body-md text-text-primary">
				<product.Intro components={{ p: Fragment }} />
			</p>
		</div>
	);
}
