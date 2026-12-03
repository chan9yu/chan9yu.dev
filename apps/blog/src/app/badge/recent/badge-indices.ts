import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { BADGE_RECENT_COUNT } from "@/shared/config/badge";

export function badgeIndices() {
	const count = Math.min(BADGE_RECENT_COUNT, getPublicPosts().length);
	return Array.from({ length: count }, (_, index) => index);
}
