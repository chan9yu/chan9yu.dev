import Image from "next/image";
import { notFound } from "next/navigation";
import { cache, Suspense } from "react";

import { CommentsSection } from "@/features/comments/components/comments-section";
import { PostMetaHeader } from "@/features/posts/components/post-meta-header";
import { PostNavigation } from "@/features/posts/components/post-navigation";
import { ReadingProgress } from "@/features/posts/components/reading-progress";
import { RelatedPosts } from "@/features/posts/components/related-posts";
import { ShareButtons } from "@/features/posts/components/share-buttons";
import { getAllPosts } from "@/features/posts/server/get-all-posts";
import { getPostDetail } from "@/features/posts/server/get-post-detail";
import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { resolveThumbnail } from "@/features/posts/server/resolve-thumbnail";
import { findAdjacentPosts } from "@/features/posts/utils/find-adjacent-posts";
import { findRelatedPostsByTags } from "@/features/posts/utils/find-related-posts-by-tags";
import { CustomMDX } from "@/features/reading/components/custom-mdx";
import { PostTocAside } from "@/features/reading/components/post-toc-aside";
import { SeriesNavigation } from "@/features/series/components/series-navigation";
import { getSeriesDetail } from "@/features/series/utils/get-series-detail";
import { ViewCounter } from "@/features/views/components/view-counter";
import { Container } from "@/shared/components/container";
import { getSiteUrl, siteMetadata } from "@/shared/config/site";
import { normalizeSlug } from "@/shared/lib/slug";
import { buildMetadata, NOT_FOUND_METADATA } from "@/shared/seo/build-metadata";
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd } from "@/shared/seo/json-ld";
import { JsonLdScript } from "@/shared/seo/json-ld-script";

type PostDetailPageProps = {
	params: Promise<{ slug: string }>;
};

const loadPostDetail = cache((slug: string) => {
	const post = getPostDetail(slug);
	if (!post) return null;

	return { ...post, image: resolveThumbnail(post.thumbnail, slug) };
});

export const dynamicParams = false;

export function generateStaticParams() {
	return getAllPosts({ includePrivate: true }).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostDetailPageProps) {
	const { slug } = await params;

	const normalized = normalizeSlug(slug);
	if (!normalized) return NOT_FOUND_METADATA;

	const post = loadPostDetail(normalized);
	if (!post) return NOT_FOUND_METADATA;

	return buildMetadata({
		title: post.title,
		description: post.description,
		path: `/posts/${post.slug}`,
		image: post.image.shareImage,
		type: "article",
		publishedAt: post.date,
		modifiedAt: post.updated,
		author: { name: siteMetadata.author, url: `${getSiteUrl()}/about` },
		tags: post.tags,
		noIndex: post.private
	});
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
	const { slug } = await params;

	const normalized = normalizeSlug(slug);
	if (!normalized) notFound();

	const detail = loadPostDetail(normalized);
	if (!detail) notFound();

	const allPosts = getPublicPosts();
	const adjacent = findAdjacentPosts(allPosts, detail.slug);
	const related = findRelatedPostsByTags(allPosts, detail);
	const currentSeries = detail.series ? getSeriesDetail(allPosts, detail.series) : null;
	const siteUrl = getSiteUrl();
	const shareUrl = `${siteUrl}/posts/${detail.slug}`;
	const thumbnailSrc = detail.image.src;

	const blogPostingLd = detail.private
		? null
		: buildBlogPostingJsonLd({
				siteUrl,
				authorName: siteMetadata.author,
				slug: detail.slug,
				title: detail.title,
				description: detail.description,
				date: detail.date,
				modified: detail.updated,
				tags: detail.tags,
				image: detail.image.shareImage
			});

	const breadcrumbLd = detail.private
		? null
		: buildBreadcrumbJsonLd({
				siteUrl,
				items: [
					{ name: siteMetadata.name, path: "/" },
					{ name: "포스트", path: "/posts" },
					{ name: detail.title, path: `/posts/${detail.slug}` }
				]
			});

	return (
		<>
			{blogPostingLd && <JsonLdScript id="blogposting-json-ld" data={blogPostingLd} />}
			{breadcrumbLd && <JsonLdScript id="breadcrumb-json-ld" data={breadcrumbLd} />}
			<ReadingProgress />
			<Container>
				<div className="short:pt-6 w420:pt-16 lg:grid-content-aside grid pt-10">
					<article className="min-w-0 space-y-10 pb-12 sm:pb-16">
						<PostMetaHeader
							post={detail}
							shareSlot={<ShareButtons title={detail.title} url={shareUrl} />}
							viewCounterSlot={
								<Suspense
									fallback={<span className="bg-muted inline-block h-4 w-12 animate-pulse rounded" aria-hidden />}
								>
									<ViewCounter slug={detail.slug} />
								</Suspense>
							}
						/>

						{currentSeries && <SeriesNavigation series={currentSeries} currentSlug={detail.slug} />}

						{thumbnailSrc && (
							<div className="relative aspect-2/1 w-full overflow-hidden rounded-lg">
								<Image
									src={thumbnailSrc}
									alt={detail.title}
									fill
									preload
									className="object-cover"
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px"
								/>
							</div>
						)}

						<section aria-label="본문" className="prose">
							<CustomMDX source={detail.contentMdx} />
						</section>

						<PostNavigation adjacent={adjacent} />

						<RelatedPosts posts={related} />

						<CommentsSection slug={detail.slug} isPrivate={detail.private} />
					</article>

					<PostTocAside items={detail.toc} />
				</div>
			</Container>
		</>
	);
}
