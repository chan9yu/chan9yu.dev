import type { MetadataRoute } from "next";

import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { getAllSeries } from "@/features/series/utils/get-all-series";
import { getSiteUrl } from "@/shared/config/site";
import { isExternalPost } from "@/shared/lib/post-link";
import { latestModifiedAt } from "@/shared/seo/latest-modified-at";
import type { ListedPost, PostSummary } from "@/shared/types/post";
import type { Series } from "@/shared/types/series";
import { TAG_INDEX_MIN_POSTS } from "@/shared/types/tag";

type BuildSitemapEntriesInput = {
	siteUrl: string;
	posts: ListedPost[];
	series: Series<PostSummary>[];
};

function groupPostsByTag(posts: ListedPost[]) {
	const grouped = new Map<string, ListedPost[]>();

	for (const post of posts) {
		for (const tag of post.tags) {
			const tagged = grouped.get(tag);
			if (tagged) {
				tagged.push(post);
			} else {
				grouped.set(tag, [post]);
			}
		}
	}

	return grouped;
}

export function buildSitemapEntries(input: BuildSitemapEntriesInput) {
	const { siteUrl, posts, series } = input;
	const siteModifiedAt = latestModifiedAt(posts);

	const staticEntries: MetadataRoute.Sitemap = [
		{ url: `${siteUrl}/`, lastModified: siteModifiedAt },
		{ url: `${siteUrl}/posts`, lastModified: siteModifiedAt },
		{ url: `${siteUrl}/series`, lastModified: siteModifiedAt },
		{ url: `${siteUrl}/tags`, lastModified: siteModifiedAt },
		{ url: `${siteUrl}/about` }
	];

	const postEntries: MetadataRoute.Sitemap = posts.flatMap((post) =>
		isExternalPost(post)
			? []
			: [{ url: `${siteUrl}/posts/${post.slug}`, lastModified: new Date(post.updated ?? post.date) }]
	);

	const seriesEntries: MetadataRoute.Sitemap = series.map((group) => ({
		url: `${siteUrl}/series/${encodeURIComponent(group.slug)}`,
		lastModified: latestModifiedAt(group.posts)
	}));

	const tagEntries: MetadataRoute.Sitemap = Array.from(groupPostsByTag(posts))
		.filter(([, tagged]) => tagged.length >= TAG_INDEX_MIN_POSTS)
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([tag, tagged]) => ({
			url: `${siteUrl}/tags/${encodeURIComponent(tag)}`,
			lastModified: latestModifiedAt(tagged)
		}));

	return [...staticEntries, ...postEntries, ...seriesEntries, ...tagEntries];
}

export function sitemap(): MetadataRoute.Sitemap {
	const posts = getListedPosts();

	return buildSitemapEntries({
		siteUrl: getSiteUrl(),
		posts,
		series: getAllSeries(getPublicPosts())
	});
}
