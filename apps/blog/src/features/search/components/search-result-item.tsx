"use client";

import { cn } from "@dev-blog/ui";
import Link from "next/link";

import { getPostLinkProps } from "@/shared/lib/post-link";

import type { SearchResult } from "../types/search-result";
import { findMatchIndices } from "../utils/find-match-indices";
import { HighlightedText } from "./highlighted-text";

type SearchResultItemProps = {
	result: SearchResult;
	onSelect: () => void;
};

export function SearchResultItem({ result, onSelect }: SearchResultItemProps) {
	const post = result.item;
	const titleIndices = findMatchIndices(result, "title");
	const descriptionIndices = findMatchIndices(result, "description");

	return (
		<Link
			{...getPostLinkProps(post)}
			onClick={onSelect}
			className={cn(
				"grid min-h-14 grid-content-aside items-center gap-4 rounded-12 px-4 py-3",
				"transition-colors hover:bg-bg-subtle focus-visible:bg-bg-subtle focus-visible:control-focus"
			)}
		>
			<span className="min-w-0">
				<span className="line-clamp-2 text-label-md text-text-primary">
					<HighlightedText source={post.title} indices={titleIndices} />
				</span>
				<span className="mt-1 line-clamp-1 text-caption-md text-text-secondary">
					<HighlightedText source={post.description} indices={descriptionIndices} />
				</span>
			</span>
			<span className="rounded-6 bg-accent-subtle px-2 py-1 text-caption-md text-accent-default">
				{post.url ? new URL(post.url).hostname : "포스트"}
				{post.url && <span className="sr-only"> (새 창에서 열림)</span>}
			</span>
		</Link>
	);
}
