import { useId } from "react";

import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { Gallery } from "../../../shared/components/doc/gallery";
import { PageHeader } from "../../../shared/components/doc/page-header";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { Product } from "../content/products";
import { PROJECTS_BY_PRODUCT } from "../content/projects";
import { useScrollToHashSection } from "../hooks/use-scroll-to-hash-section";
import type { OutlinedSection } from "../types/section";
import { BookmarkList } from "./bookmark-list";
import { DocOutline } from "./doc-outline";
import { OutlinedSections } from "./outlined-sections";
import { ProductIntro } from "./product-intro";
import { ProductProjects } from "./product-projects";
import { ProductProperties } from "./product-properties";
import { ProductStory } from "./product-story";

type ProductPageProps = {
	product: Product;
};

export function ProductPage({ product }: ProductPageProps) {
	const isScreen = usePresentation() === "screen";
	const idPrefix = useId();

	const sections: readonly OutlinedSection[] = [
		{
			id: "story",
			title: product.story.title,
			content: <ProductStory milestones={product.story.milestones} />
		},
		...(product.screens.length
			? [
					{
						id: "screens",
						title: "서비스 화면",
						content: (
							<Gallery
								kind="screen"
								items={product.screens.map(({ image, caption }) => ({ src: image, alt: "", caption }))}
							/>
						)
					}
				]
			: []),
		{
			id: "projects",
			title: "프로젝트",
			content: <ProductProjects projects={PROJECTS_BY_PRODUCT[product.slug]} />
		},
		{
			id: "news",
			title: "제품 소식",
			content: <BookmarkList bookmarks={product.news} />
		}
	];

	useScrollToHashSection(idPrefix, sections);

	return (
		<DocFrame measure="wide" aside={<DocOutline idPrefix={idPrefix} sections={sections} />}>
			<PageHeader
				icon={product.icon}
				title={product.name}
				summary={isScreen ? null : <ProductIntro product={product} />}
			>
				<p className="pt-1.5 text-body-md text-text-secondary">{product.summary}</p>
				<ProductProperties product={product} />
			</PageHeader>
			{isScreen && (
				<section aria-label="제품 소개" className="rounded-24 bg-bg-default p-5">
					<ProductIntro product={product} />
				</section>
			)}
			<OutlinedSections idPrefix={idPrefix} sections={sections} />
		</DocFrame>
	);
}
