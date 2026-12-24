import type { PostSummary } from "@/shared/types/post";

export function findAdjacentPosts(posts: PostSummary[], slug: string) {
	const index = posts.findIndex((post) => post.slug === slug);

	if (index === -1) {
		return { prev: null, next: null };
	}

	return {
		prev: posts[index + 1] ?? null,
		next: posts[index - 1] ?? null
	};
}
