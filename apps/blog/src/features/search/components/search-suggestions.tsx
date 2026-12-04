"use client";

import { Hash, TrendingUp } from "lucide-react";
import Link from "next/link";

import { formatDate } from "@/shared/lib/format/format-date";
import { formatLocalizedSlug } from "@/shared/lib/format/format-localized-slug";
import { getPostLinkProps } from "@/shared/lib/post-link";
import { getTrendingTags } from "@/shared/lib/tags/get-trending-tags";

import type { SearchPost } from "../types/search-post";

const RECENT_POSTS_LIMIT = 3;
const TRENDING_TAGS_LIMIT = 5;

type SearchSuggestionsProps = {
	posts: SearchPost[];
	onSelect: () => void;
};

export function SearchSuggestions({ posts, onSelect }: SearchSuggestionsProps) {
	if (posts.length === 0) {
		return (
			<div className="text-muted-foreground flex items-center justify-center py-12 text-center text-sm">
				검색어를 입력하세요
			</div>
		);
	}

	const trendingTags = getTrendingTags(posts, TRENDING_TAGS_LIMIT);
	const recentPosts = posts.slice(0, RECENT_POSTS_LIMIT);

	return (
		<div className="space-y-4 px-2 py-3" aria-label="검색 추천">
			{trendingTags.length > 0 && (
				<section aria-labelledby="search-trending-tags-heading">
					<h2
						id="search-trending-tags-heading"
						className="text-muted-foreground mb-2 flex items-center gap-1.5 px-1 text-xs font-medium tracking-wide uppercase"
					>
						<TrendingUp className="size-3.5" aria-hidden />
						인기 태그
					</h2>
					<ul className="flex flex-wrap gap-2 px-1">
						{trendingTags.map(({ tag }) => (
							<li key={tag}>
								<Link
									href={`/tags/${encodeURIComponent(tag)}`}
									onClick={onSelect}
									className="border-border-subtle text-muted-foreground hover:border-accent/50 hover:bg-accent-subtle hover:text-accent focus-visible:ring-ring inline-flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
								>
									<Hash className="size-3" aria-hidden />
									{formatLocalizedSlug(tag)}
								</Link>
							</li>
						))}
					</ul>
				</section>
			)}

			<section aria-labelledby="search-recent-posts-heading">
				<h2
					id="search-recent-posts-heading"
					className="text-muted-foreground mb-2 px-1 text-xs font-medium tracking-wide uppercase"
				>
					최근 포스트
				</h2>
				<ul className="space-y-1">
					{recentPosts.map((post) => (
						<li key={post.slug}>
							<Link
								{...getPostLinkProps(post)}
								onClick={onSelect}
								className="hover:bg-muted focus-visible:bg-muted focus-visible:ring-ring flex min-h-14 flex-col justify-center rounded-md px-4 py-3 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
							>
								<p className="text-foreground line-clamp-1 text-sm font-medium">
									{post.title}
									{post.url && <span className="sr-only"> (새 창에서 열림)</span>}
								</p>
								<p className="text-muted-foreground line-clamp-1 text-xs tabular-nums">{formatDate(post.date)}</p>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
