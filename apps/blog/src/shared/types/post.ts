import type { ExternalPost, PostFrontmatter } from "./frontmatter";

export type PostSummary = PostFrontmatter & {
	readingTimeMinutes: number;
};

export type ListedPost = PostSummary | ExternalPost;

export type AdjacentPosts = {
	prev: PostSummary | null;
	next: PostSummary | null;
};

export type RelatedPost = PostSummary & {
	overlapScore: number;
};
