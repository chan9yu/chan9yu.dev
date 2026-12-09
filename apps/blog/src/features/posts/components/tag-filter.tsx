"use client";

import { cn } from "@dev-blog/ui";

import { SidebarTitle } from "@/shared/components/sidebar-title";
import { formatLocalizedSlug } from "@/shared/lib/format/format-localized-slug";
import type { TagCount } from "@/shared/types/tag";

import { pushActiveTag } from "../hooks/use-active-tag";
import { RailItem } from "./rail-item";

type TagFilterProps = {
	tags: TagCount[];
	activeTag: string | null;
};

export function TagFilter({ tags, activeTag }: TagFilterProps) {
	const handleSelect = (tag: string | null) => () => pushActiveTag(tag);

	return (
		<div
			className={cn(
				"sticky top-(--sticky-offset) hidden max-h-tag-rail",
				"min-w-0 self-start overflow-y-auto lg:block"
			)}
		>
			<div className="mb-2.5">
				<SidebarTitle>태그</SidebarTitle>
			</div>
			<nav aria-label="태그로 좁히기" className="flex flex-col gap-1">
				<RailItem active={activeTag === null} onClick={handleSelect(null)}>
					전체
				</RailItem>
				{tags.map(({ tag, slug, count }) => (
					<RailItem key={slug} active={activeTag === tag} onClick={handleSelect(tag)}>
						<span className="truncate">
							{formatLocalizedSlug(tag)} ({count})
						</span>
					</RailItem>
				))}
			</nav>
		</div>
	);
}
