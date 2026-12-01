import type { TaggedPost } from "@/shared/types/tag";

import { getTagCounts } from "./get-tag-counts";

const DEFAULT_LIMIT = 10;

export function getTrendingTags(posts: TaggedPost[], limit = DEFAULT_LIMIT) {
	return getTagCounts(posts).slice(0, limit);
}
