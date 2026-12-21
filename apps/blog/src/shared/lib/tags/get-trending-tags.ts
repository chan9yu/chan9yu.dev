import type { TaggedPost } from "@/shared/types/tag";

import { getTagCounts } from "./get-tag-counts";

export function getTrendingTags(posts: TaggedPost[], limit: number) {
	return getTagCounts(posts).slice(0, limit);
}
