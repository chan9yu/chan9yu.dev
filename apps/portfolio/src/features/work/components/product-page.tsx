import { cn } from "@dev-blog/ui";
import { ArrowUpRight, Calendar, Code, Link as LinkIcon, Play, User } from "lucide-react";
import { Fragment, useId } from "react";

import { BookmarkList } from "../../../shared/components/doc/bookmark-list";
import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { PageHeader } from "../../../shared/components/doc/page-header";
import { Property, PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import { usePresentation } from "../../../shared/lib/presentation";
import type { Product } from "../content/products";
import { PROJECTS_BY_PRODUCT } from "../content/projects";
import { useScrollToHashSection } from "../hooks/use-scroll-to-hash-section";
import type { OutlinedSection } from "./outlined-sections";
import { DocOutline, OutlinedSections } from "./outlined-sections";
import { ProductProjects } from "./product-projects";
import { ProductStory } from "./product-story";
import { ScreenshotGallery } from "./screenshot-gallery";

type ProductIntroProps = {
	product: Product;
};

function ProductIntro({ product }: ProductIntroProps) {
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

type ProductPropertiesProps = {
	product: Product;
};

function ProductProperties({ product }: ProductPropertiesProps) {
	return (
		<PropertyList>
			<Property icon={Calendar} name="기간">
				{product.period}
			</Property>
			<Property icon={User} name="맡은 일">
				{product.role}
			</Property>
			<Property icon={Code} name="기술">
				{product.stack.map((skill) => (
					<Tag key={skill} tone="gray">
						{skill}
					</Tag>
				))}
			</Property>
			<Property icon={LinkIcon} name="제품 페이지">
				<a
					href={product.site.href}
					target="_blank"
					rel="noreferrer"
					className={cn(
						"inline-flex items-center gap-1.5 rounded-6",
						"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
					)}
				>
					<span className="underline">{product.site.label}</span>
					<ArrowUpRight aria-hidden className="text-text-tertiary" size={14} nonScalingStroke strokeWidth={2} />
				</a>
			</Property>
		</PropertyList>
	);
}

type ProductPageProps = {
	product: Product;
};

export function ProductPage({ product }: ProductPageProps) {
	const isScreen = usePresentation() === "screen";
	const idPrefix = useId();

	const sections: readonly OutlinedSection[] = [
		{ id: "story", title: product.story.title, content: <ProductStory milestones={product.story.milestones} /> },
		{ id: "screens", title: "서비스 화면", content: <ScreenshotGallery screens={product.screens} /> },
		{
			id: "projects",
			title: "프로젝트",
			content: <ProductProjects projects={PROJECTS_BY_PRODUCT[product.slug]} />
		},
		{ id: "news", title: "제품 소식", content: <BookmarkList bookmarks={product.news} /> }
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
