"use client";

import { cn, Tag } from "@dev-blog/ui";
import { TrendingUp } from "lucide-react";
import Link from "next/link";

import { formatDate } from "@/shared/lib/format/format-date";
import { formatLocalizedSlug } from "@/shared/lib/format/format-localized-slug";
import { getPostLinkProps } from "@/shared/lib/post-link";
import { getTrendingTags } from "@/shared/lib/tags/get-trending-tags";

import { RECENT_POSTS_LIMIT, TRENDING_TAGS_LIMIT } from "../constants/search-suggestions";
import type { SearchPost } from "../types/search-post";

type SearchSuggestionsProps = {
	posts: SearchPost[];
	onSelect: () => void;
};

export function SearchSuggestions({ posts, onSelect }: SearchSuggestionsProps) {
	if (posts.length === 0) {
		return (
			<div className="flex items-center justify-center py-12 text-center text-small-md text-text-secondary">
				검색어를 입력하세요
			</div>
		);
	}

	const trendingTags = getTrendingTags(posts, TRENDING_TAGS_LIMIT);
	const recentPosts = posts.slice(0, RECENT_POSTS_LIMIT);

	return (
		<div className="space-y-5 px-3 py-4" aria-label="검색 추천">
			{trendingTags.length > 0 && (
				<section aria-labelledby="search-trending-tags-heading">
					<h2
						id="search-trending-tags-heading"
						className="mb-2 flex items-center gap-1.5 px-1 text-caption-md text-text-tertiary"
					>
						<TrendingUp className="size-3.5" aria-hidden />
						인기 태그
					</h2>
					<ul className="flex flex-wrap gap-2 px-1">
						{trendingTags.map(({ tag }) => (
							<li key={tag}>
								<Tag as={Link} href={`/tags/${encodeURIComponent(tag)}`} onClick={onSelect}>
									<span className="truncate">
										<span aria-hidden>#</span>
										{formatLocalizedSlug(tag)}
									</span>
								</Tag>
							</li>
						))}
					</ul>
				</section>
			)}

			<section aria-labelledby="search-recent-posts-heading">
				<h2 id="search-recent-posts-heading" className="mb-2 px-1 text-caption-md text-text-tertiary">
					최근 포스트
				</h2>
				<ul className="search-recent space-y-1">
					{recentPosts.map((post) => (
						<li key={post.slug}>
							<Link
								{...getPostLinkProps(post)}
								onClick={onSelect}
								className={cn(
									"flex min-h-14 flex-col justify-center gap-1 rounded-12 px-3 py-3",
									"transition-colors hover:bg-bg-subtle focus-visible:bg-bg-subtle focus-visible:control-focus"
								)}
							>
								<p className="line-clamp-1 text-label-md text-text-primary">
									{post.title}
									{post.url && <span className="sr-only"> (새 창에서 열림)</span>}
								</p>
								<p className="line-clamp-1 text-caption-md text-text-secondary tabular-nums">{formatDate(post.date)}</p>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
