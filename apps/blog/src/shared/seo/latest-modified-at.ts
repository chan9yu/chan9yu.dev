import type { PostSummary } from "@/shared/types/post";

export function latestModifiedAt(posts: PostSummary[]) {
	let latest: Date | undefined;

	for (const post of posts) {
		const modified = new Date(post.updated ?? post.date);
		if (!latest || modified > latest) {
			latest = modified;
		}
	}

	return latest;
}
