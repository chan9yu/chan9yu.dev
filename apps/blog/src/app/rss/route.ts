import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { getSiteUrl, siteMetadata } from "@/shared/config/site";
import { buildRssFeed } from "@/shared/seo/build-rss-feed";

export const dynamic = "force-static";

export function GET() {
	const xml = buildRssFeed({
		siteUrl: getSiteUrl(),
		siteTitle: siteMetadata.title,
		siteDescription: siteMetadata.description,
		authorName: siteMetadata.author,
		locale: siteMetadata.locale,
		posts: getPublicPosts()
	});

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=UTF-8",
			"Cache-Control": "s-maxage=3600"
		}
	});
}
