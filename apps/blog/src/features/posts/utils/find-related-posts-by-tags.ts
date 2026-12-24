import type { PostSummary, RelatedPost } from "@/shared/types/post";

const RELATED_POST_LIMIT = 3;

export function findRelatedPostsByTags(posts: PostSummary[], target: PostSummary): RelatedPost[] {
	if (target.tags.length === 0) {
		return [];
	}

	return posts
		.filter((post) => post.slug !== target.slug)
		.map((post) => ({
			...post,
			overlapScore: post.tags.filter((tag) => target.tags.includes(tag)).length
		}))
		.filter((post) => post.overlapScore > 0)
		.sort((a, b) => b.overlapScore - a.overlapScore)
		.slice(0, RELATED_POST_LIMIT);
}
