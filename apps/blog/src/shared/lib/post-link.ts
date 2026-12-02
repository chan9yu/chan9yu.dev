import type { ExternalPost } from "@/shared/types/frontmatter";
import type { ListedPost } from "@/shared/types/post";

export function isExternalPost(post: ListedPost): post is ExternalPost {
	return "url" in post;
}

export function getPostHref(post: { slug: string; url?: string }) {
	return post.url ?? `/posts/${post.slug}`;
}
