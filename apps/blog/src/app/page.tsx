import { Button } from "@chan9yu/ui";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { HomeHero } from "@/features/home/components/home-hero";
import { PopularPosts } from "@/features/home/components/popular-posts";
import { SidebarSection } from "@/features/home/components/sidebar-section";
import { TrendingSeries } from "@/features/home/components/trending-series";
import { TrendingTags } from "@/features/home/components/trending-tags";
import {
	POPULAR_POSTS_LIMIT,
	RECENT_POSTS_LIMIT,
	TRENDING_SERIES_LIMIT,
	TRENDING_TAGS_LIMIT,
	WEBSITE_JSON_LD
} from "@/features/home/constants/home";
import { RecentPostsList } from "@/features/posts/components/recent-posts-list";
import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { getTrendingPosts } from "@/features/posts/server/get-trending-posts";
import { resolvePostThumbnails } from "@/features/posts/server/resolve-thumbnail";
import { getTrendingSeries } from "@/features/series/utils/get-trending-series";
import { Container } from "@/shared/components/container";
import { OG_DEFAULT_IMAGE, SITE_METADATA } from "@/shared/config/site";
import { getTrendingTags } from "@/shared/lib/tags/get-trending-tags";
import { buildMetadata } from "@/shared/seo/build-metadata";
import { JsonLdScript } from "@/shared/seo/json-ld-script";

export const metadata: Metadata = buildMetadata({
	title: SITE_METADATA.title,
	description: SITE_METADATA.description,
	path: "/",
	image: OG_DEFAULT_IMAGE
});

export const revalidate = 3600;

export default async function HomePage() {
	const allPosts = getPublicPosts();
	const recentPosts = resolvePostThumbnails(getListedPosts().slice(0, RECENT_POSTS_LIMIT));

	const trending = await getTrendingPosts(allPosts, POPULAR_POSTS_LIMIT);
	const popularPosts = resolvePostThumbnails(trending.posts);

	const trendingSeries = getTrendingSeries(allPosts, TRENDING_SERIES_LIMIT);
	const trendingTags = getTrendingTags(allPosts, TRENDING_TAGS_LIMIT);

	return (
		<Container>
			<JsonLdScript id="website-json-ld" data={WEBSITE_JSON_LD} />
			<div className="grid gap-14 pt-10 w420:pt-16 lg:grid-home short:pt-6">
				<div className="min-w-0 space-y-14">
					<HomeHero />

					<section aria-labelledby="recent-posts-title">
						<RecentPostsList
							posts={recentPosts}
							title="최근 포스트"
							titleId="recent-posts-title"
							footer={
								<div className="group grid">
									<Button as={Link} href="/posts" kind="gray">
										전체 포스트 보기
										<ArrowRight
											className="size-4.5 transition-transform duration-base motion-safe:group-hover:translate-x-1"
											aria-hidden
										/>
									</Button>
								</div>
							}
						/>
					</section>
				</div>

				<aside aria-label="추천 블록" className="hidden min-w-0 lg:block">
					<div className="sticky top-(--sticky-offset) space-y-6 divide-y divide-border-subtle">
						<SidebarSection title="Popular Posts" titleId="popular-posts-title">
							<PopularPosts posts={popularPosts} />
						</SidebarSection>
						<SidebarSection title="Popular Series" titleId="trending-series-title">
							<TrendingSeries series={trendingSeries} />
						</SidebarSection>
						<SidebarSection title="Popular Tags" titleId="trending-tags-title">
							<TrendingTags tags={trendingTags} />
						</SidebarSection>
					</div>
				</aside>
			</div>
		</Container>
	);
}
