import { Play } from "lucide-react";
import { Fragment } from "react";

import type { Product } from "../content/products";

type ProductIntroProps = {
	product: Product;
};

export function ProductIntro({ product }: ProductIntroProps) {
	return (
		<div className="flex flex-col gap-4">
			<div className="flex flex-col gap-2">
				<div className="grid aspect-video place-items-center rounded-16 bg-bg-muted">
					<button
						type="button"
						disabled
						aria-label={`${product.name} 소개 영상 재생`}
						className="grid size-14 place-items-center rounded-full bg-bg-default"
					>
						<Play aria-hidden className="text-text-primary" size={22} nonScalingStroke strokeWidth={2} />
					</button>
				</div>
				<p className="text-caption-md text-text-tertiary">제품 소개 영상. 누르면 이 자리에서 재생됩니다.</p>
			</div>
			<p className="text-body-md text-text-primary">
				<product.Intro components={{ p: Fragment }} />
			</p>
		</div>
	);
}
