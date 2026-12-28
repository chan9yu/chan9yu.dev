import { cn } from "@chan9yu/ui";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

import { useAppAddress } from "../../../shared/hooks/use-app-address";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import { PRODUCT_FOLDER_ICONS, PRODUCT_SHORTCUTS } from "../constants/product-shortcuts";
import { toProductPath } from "../content/products";
import { ReadmeLinks } from "./readme-links";

type ProductShortcutsProps = { shouldShowProjects?: boolean };

export function ProductShortcuts({ shouldShowProjects = true }: ProductShortcutsProps) {
	const { search } = useAppAddress();
	const isScreen = usePresentation() === "screen";

	return (
		<div className={shouldShowProjects ? "grid grid-cols-2 gap-8" : "grid gap-2 @xl:grid-cols-2 @xl:gap-8"}>
			{PRODUCT_SHORTCUTS.map(({ product, projectCount, readmeProjects }) => (
				<section key={product.slug} className="flex min-w-0 flex-col">
					<div className="flex items-center justify-between gap-2 pr-1 pl-2">
						<h2 className="flex items-center gap-2">
							<img src={PRODUCT_FOLDER_ICONS[product.slug]} alt="" className="size-5.5 drop-shadow-xs" />
							<span className="type-body-strong text-text-primary">{product.name}</span>
							<span className="text-caption-md text-text-tertiary">
								<span className="sr-only">프로젝트 </span>
								{projectCount}
								<span className="sr-only">개</span>
							</span>
						</h2>
						<Link
							aria-label={`${product.name} 소개 보기`}
							to={{ pathname: toProductPath(product), search: isScreen ? search : "" }}
							className={cn(
								"flex min-h-6 items-center gap-0.5 rounded-6",
								"text-caption-md text-text-secondary",
								"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
							)}
						>
							소개 보기
							<ChevronRight aria-hidden size={14} nonScalingStroke strokeWidth={2} />
						</Link>
					</div>
					<p className="pt-0.5 pb-2 pl-2 text-caption-md text-text-tertiary">
						{product.service}. {product.period}
					</p>
					{shouldShowProjects && <ReadmeLinks projects={readmeProjects} />}
				</section>
			))}
		</div>
	);
}
