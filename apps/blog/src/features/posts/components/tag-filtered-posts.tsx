"use client";

import { formatLocalizedSlug } from "@/shared/lib/format/format-localized-slug";
import { getPostsByTag } from "@/shared/lib/tags/get-posts-by-tag";
import type { PostSummary } from "@/shared/types/post";
import type { TagCount } from "@/shared/types/tag";

import { useActiveTag } from "../hooks/use-active-tag";
import { PostList } from "./post-list";
import { TagFilter } from "./tag-filter";

type TagFilteredPostsProps = {
	posts: PostSummary[];
	tags: TagCount[];
};

export function TagFilteredPosts({ posts, tags }: TagFilteredPostsProps) {
	const activeTag = useActiveTag();

	const visiblePosts = activeTag ? getPostsByTag(posts, activeTag) : posts;
	const scope = activeTag ? `#${formatLocalizedSlug(activeTag)}` : "전체";
	const countLabel = `${scope}, ${visiblePosts.length}개의 포스트`;

	return (
		<div className="lg:grid-tag-rail grid gap-7 lg:gap-11">
			<TagFilter tags={tags} activeTag={activeTag} />

			<div className="min-w-0">
				<p role="status" aria-live="polite" className="sr-only">
					{countLabel}
				</p>

				<PostList key={activeTag ?? ""} posts={visiblePosts} countLabel={countLabel} />
			</div>
		</div>
	);
}
