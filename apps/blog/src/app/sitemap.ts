import type { MetadataRoute } from "next";

import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { getAllSeries } from "@/features/series/utils/get-all-series";
import { getSiteUrl } from "@/shared/config/site";
import { buildSitemapEntries } from "@/shared/seo/build-sitemap-entries";

export default function sitemap(): MetadataRoute.Sitemap {
	return buildSitemapEntries({
		siteUrl: getSiteUrl(),
		posts: getListedPosts(),
		series: getAllSeries(getPublicPosts())
	});
}
