import type { PostFrontmatter } from "./frontmatter";

export type PostSummary = PostFrontmatter & {
	readingTimeMinutes: number;
};

export type AdjacentPosts = {
	prev: PostSummary | null;
	next: PostSummary | null;
};

export type RelatedPost = PostSummary & {
	overlapScore: number;
};
