import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { HomeHero } from "@/features/home/components/home-hero";
import { HomeSidebar } from "@/features/home/components/home-sidebar";
import { PopularPosts } from "@/features/home/components/popular-posts";
import { SidebarSection } from "@/features/home/components/sidebar-section";
import { TrendingSeries } from "@/features/home/components/trending-series";
import { TrendingTags } from "@/features/home/components/trending-tags";
import { RecentPostsList } from "@/features/posts/components/recent-posts-list";
import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { getTrendingPosts } from "@/features/posts/server/get-trending-posts";
import { resolvePostThumbnails } from "@/features/posts/server/resolve-thumbnail";
import { getTrendingSeries } from "@/features/series/utils/get-trending-series";
import { Container } from "@/shared/components/container";
import { getSiteUrl, OG_DEFAULT_IMAGE, siteMetadata } from "@/shared/config/site";
import { getTrendingTags } from "@/shared/lib/tags/get-trending-tags";
import { buildMetadata } from "@/shared/seo/build-metadata";
import { buildWebSiteJsonLd } from "@/shared/seo/json-ld";
import { JsonLdScript } from "@/shared/seo/json-ld-script";

export const metadata: Metadata = buildMetadata({
	title: siteMetadata.title,
	description: siteMetadata.description,
	path: "/",
	image: OG_DEFAULT_IMAGE
});

const websiteJsonLd = buildWebSiteJsonLd({
	siteUrl: getSiteUrl(),
	siteName: siteMetadata.siteName,
	alternateName: siteMetadata.name,
	description: siteMetadata.description,
	authorName: siteMetadata.author
});

export const revalidate = 3600;

const RECENT_POSTS_LIMIT = 6;
const POPULAR_POSTS_LIMIT = 5;
const TRENDING_SERIES_LIMIT = 3;
const TRENDING_TAGS_LIMIT = 10;

export default async function HomePage() {
	const allPosts = getPublicPosts();
	const recentPosts = resolvePostThumbnails(getListedPosts().slice(0, RECENT_POSTS_LIMIT));

	const trending = await getTrendingPosts(allPosts, POPULAR_POSTS_LIMIT);
	const popularPosts = resolvePostThumbnails(trending.posts);

	const trendingSeries = getTrendingSeries(allPosts, TRENDING_SERIES_LIMIT);
	const trendingTags = getTrendingTags(allPosts, TRENDING_TAGS_LIMIT);

	return (
		<Container>
			<JsonLdScript id="website-json-ld" data={websiteJsonLd} />
			<div className="short:pt-6 w420:pt-16 lg:grid-home grid gap-12 pt-10 lg:gap-14">
				<div className="min-w-0 space-y-14">
					<HomeHero />

					<section aria-labelledby="recent-posts-title">
						<RecentPostsList
							posts={recentPosts}
							title="최근 포스트"
							titleId="recent-posts-title"
							footer={
								<Link
									href="/posts"
									className="group bg-card border-border-subtle text-muted-foreground hover:border-accent/40 hover:text-accent focus-visible:ring-ring flex h-12 items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
								>
									전체 포스트 보기
									<ArrowRight
										className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
										aria-hidden
									/>
								</Link>
							}
						/>
					</section>
				</div>

				<HomeSidebar>
					<SidebarSection title="Popular Posts" titleId="popular-posts-title">
						<PopularPosts posts={popularPosts} />
					</SidebarSection>
					<SidebarSection title="Popular Series" titleId="trending-series-title">
						<TrendingSeries series={trendingSeries} />
					</SidebarSection>
					<SidebarSection title="Popular Tags" titleId="trending-tags-title">
						<TrendingTags tags={trendingTags} />
					</SidebarSection>
				</HomeSidebar>
			</div>
		</Container>
	);
}
