import { getSiteUrl, SITE_METADATA } from "@/shared/config/site";
import { buildWebSiteJsonLd } from "@/shared/seo/json-ld";

export const WEBSITE_JSON_LD = buildWebSiteJsonLd({
	siteUrl: getSiteUrl(),
	siteName: SITE_METADATA.siteName,
	alternateName: SITE_METADATA.name,
	description: SITE_METADATA.description,
	authorName: SITE_METADATA.author
});

export const RECENT_POSTS_LIMIT = 6;
export const POPULAR_POSTS_LIMIT = 5;
export const TRENDING_SERIES_LIMIT = 3;
export const TRENDING_TAGS_LIMIT = 10;
