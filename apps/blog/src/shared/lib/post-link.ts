import type { ExternalPost } from "@/shared/types/frontmatter";
import type { ListedPost } from "@/shared/types/post";

export function isExternalPost(post: ListedPost): post is ExternalPost {
	return "url" in post;
}

export function getPostLinkProps(post: { slug: string; url?: string }) {
	if (post.url === undefined) {
		return {
			href: `/posts/${post.slug}`
		};
	}

	return {
		href: post.url,
		target: "_blank",
		rel: "noopener noreferrer"
	};
}
