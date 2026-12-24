import { cache } from "react";

import { getPostDetail } from "@/features/posts/server/get-post-detail";
import { resolveThumbnail } from "@/features/posts/server/resolve-thumbnail";

export const loadPostDetail = cache((slug: string) => {
	const post = getPostDetail(slug);
	if (!post) {
		return null;
	}

	return {
		...post,
		image: resolveThumbnail(post.thumbnail, slug)
	};
});
