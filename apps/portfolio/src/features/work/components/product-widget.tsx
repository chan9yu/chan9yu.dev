import { cn } from "@dev-blog/ui";
import { Link } from "react-router";

import type { Product } from "../content/products";
import { toProductPath } from "../content/products";

type ProductWidgetProps = {
	product: Product;
};

export function ProductWidget({ product }: ProductWidgetProps) {
	return (
		<Link
			to={toProductPath(product)}
			className={cn(
				"flex size-full flex-col justify-between p-4",
				"rounded-widget bg-linear-to-br from-8% to-92% break-keep",
				"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
				"md:px-5 md:py-4.5",
				product.slug === "remotevs"
					? "from-desktop-widget-vs-from to-desktop-widget-vs-to text-accent-foreground"
					: "from-desktop-widget-rv-from to-desktop-widget-rv-to text-text-inverse"
			)}
		>
			<span className="text-label-md">{product.name}</span>
			<span className="flex flex-col gap-0.5">
				<span className="type-figure-md md:type-figure-lg">{product.highlight.figure}</span>
				<span className="text-caption-md opacity-80">{product.highlight.caption}</span>
			</span>
		</Link>
	);
}
