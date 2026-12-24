import type { DatedPost } from "@/shared/types/series";

export function sortPostsByDateDescending<TPost extends DatedPost>(posts: TPost[]) {
	return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
