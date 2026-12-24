import { badgeIndices } from "@/features/posts/server/badge-indices";
import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { BADGE_CACHE_CONTROL, parseBadgeIndex } from "@/shared/config/badge";
import { getSiteUrl } from "@/shared/config/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
	return badgeIndices().map((index) => ({ index: String(index) }));
}

export async function GET(request: Request, { params }: { params: Promise<{ index: string }> }) {
	const { index: raw } = await params;

	const index = parseBadgeIndex(raw);
	if (index === null) return new Response("Not Found", { status: 404 });

	const post = getPublicPosts()[index];
	if (!post) return new Response("Not Found", { status: 404 });

	return new Response(null, {
		status: 302,
		headers: {
			Location: `${getSiteUrl()}/posts/${post.slug}`,
			"Cache-Control": BADGE_CACHE_CONTROL
		}
	});
}
