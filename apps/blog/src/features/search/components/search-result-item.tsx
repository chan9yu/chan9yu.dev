"use client";

import { cn } from "@dev-blog/ui";
import type { FuseResult } from "fuse.js";
import Link from "next/link";
import type { ReactNode } from "react";

import { getPostLinkProps } from "@/shared/lib/post-link";

import type { SearchPost } from "../types/search-post";

type SearchResult = FuseResult<SearchPost>;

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
					{renderHighlighted(post.title, titleIndices)}
				</span>
				<span className="mt-1 line-clamp-1 text-caption-md text-text-secondary">
					{renderHighlighted(post.description, descriptionIndices)}
				</span>
			</span>
			<span className="rounded-6 bg-accent-subtle px-2 py-1 text-caption-md text-accent-default">
				{post.url ? new URL(post.url).hostname : "포스트"}
				{post.url && <span className="sr-only"> (새 창에서 열림)</span>}
			</span>
		</Link>
	);
}

function findMatchIndices(result: SearchResult, key: "title" | "description") {
	const match = result.matches?.find((m) => m.key === key);
	return match?.indices ?? [];
}

function renderHighlighted(source: string, indices: ReadonlyArray<readonly [number, number]>) {
	if (indices.length === 0) return source;

	const sorted = [...indices].sort((a, b) => a[0] - b[0]);
	const chunks: ReactNode[] = [];
	let cursor = 0;

	sorted.forEach(([start, end]) => {
		const sliceEnd = end + 1;
		if (sliceEnd <= cursor) return;

		const effectiveStart = Math.max(start, cursor);
		if (effectiveStart > cursor) {
			chunks.push(source.slice(cursor, effectiveStart));
		}
		chunks.push(
			<mark key={effectiveStart} className="rounded-6 bg-accent-subtle px-0.5 text-text-primary">
				{source.slice(effectiveStart, sliceEnd)}
			</mark>
		);
		cursor = sliceEnd;
	});

	if (cursor < source.length) {
		chunks.push(source.slice(cursor));
	}

	return chunks;
}
