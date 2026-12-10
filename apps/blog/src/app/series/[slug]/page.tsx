import { BookOpen } from "lucide-react";
import { notFound } from "next/navigation";
import { cache } from "react";

import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { SeriesPostRow } from "@/features/series/components/series-post-row";
import { getAllSeriesMeta } from "@/features/series/server/get-all-series-meta";
import { getAllSeries } from "@/features/series/utils/get-all-series";
import { getSeriesDetail } from "@/features/series/utils/get-series-detail";
import { stripSeriesPrefix } from "@/features/series/utils/strip-series-prefix";
import { Container } from "@/shared/components/container";
import { DetailHeader } from "@/shared/components/detail-header";
import { getSiteUrl, SITE_METADATA } from "@/shared/config/site";
import { buildMetadata, NOT_FOUND_METADATA } from "@/shared/seo/build-metadata";
import { buildBreadcrumbJsonLd } from "@/shared/seo/json-ld";
import { JsonLdScript } from "@/shared/seo/json-ld-script";

type SeriesDetailPageProps = {
	params: Promise<{ slug: string }>;
};

const findSeriesBySlug = cache((slug: string) => getSeriesDetail(getPublicPosts(), slug, getAllSeriesMeta()));

const EAGER_THUMBNAIL_COUNT = 3;

export const dynamicParams = false;

export async function generateStaticParams() {
	return getAllSeries(getPublicPosts(), getAllSeriesMeta()).map((series) => ({ slug: series.slug }));
}

export async function generateMetadata({ params }: SeriesDetailPageProps) {
	const { slug } = await params;
	const series = findSeriesBySlug(decodeURIComponent(slug));
	if (!series) return NOT_FOUND_METADATA;

	return buildMetadata({
		title: series.name,
		description:
			series.description ?? `‘${series.name}’ 시리즈의 글 ${series.posts.length}편을 연재 순서대로 모았습니다.`,
		path: `/series/${encodeURIComponent(series.slug)}`
	});
}

export default async function SeriesDetailPage({ params }: SeriesDetailPageProps) {
	const { slug } = await params;
	const series = findSeriesBySlug(decodeURIComponent(slug));
	if (!series) notFound();

	const breadcrumbLd = buildBreadcrumbJsonLd({
		siteUrl: getSiteUrl(),
		items: [
			{ name: SITE_METADATA.name, path: "/" },
			{ name: "시리즈", path: "/series" },
			{ name: series.name, path: `/series/${encodeURIComponent(series.slug)}` }
		]
	});

	return (
		<>
			<JsonLdScript id="series-breadcrumb-json-ld" data={breadcrumbLd} />
			<Container>
				<div className="pt-10 pb-8 w420:pt-16 lg:pb-10 short:pt-6">
					<DetailHeader
						parent={{ label: "시리즈", href: "/series" }}
						title={series.name}
						description={series.description}
						meta={
							<span className="inline-flex items-center gap-2">
								<BookOpen className="size-4" aria-hidden />총 {series.posts.length}개의 글
							</span>
						}
					/>

					<ol className="space-y-4" aria-label="시리즈 포스트">
						{series.posts.map((post, index) => (
							<SeriesPostRow
								key={post.slug}
								order={post.seriesOrder}
								slug={post.slug}
								title={stripSeriesPrefix(post.title, series.name)}
								description={post.description}
								date={post.date}
								thumbnail={post.thumbnail}
								eager={index < EAGER_THUMBNAIL_COUNT}
							/>
						))}
					</ol>
				</div>
			</Container>
		</>
	);
}
