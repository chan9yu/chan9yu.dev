import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { getSiteUrl, SITE_METADATA } from "@/shared/config/site";
import { buildRssFeed } from "@/shared/seo/build-rss-feed";

export const dynamic = "force-static";

export function GET() {
	const xml = buildRssFeed({
		siteUrl: getSiteUrl(),
		siteTitle: SITE_METADATA.title,
		siteDescription: SITE_METADATA.description,
		authorName: SITE_METADATA.author,
		locale: SITE_METADATA.locale,
		posts: getPublicPosts()
	});

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=UTF-8",
			"Cache-Control": "s-maxage=3600"
		}
	});
}
