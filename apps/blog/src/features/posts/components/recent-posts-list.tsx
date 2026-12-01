"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { SectionTitle } from "@/shared/components/section-title";
import type { PostSummary } from "@/shared/types/post";

import type { ViewMode } from "./post-view-swap";
import { PostViewSwap } from "./post-view-swap";
import { ViewToggle } from "./view-toggle";

type RecentPostsListProps = {
	posts: PostSummary[];
	title: ReactNode;
	titleId?: string;
	footer?: ReactNode;
};

export function RecentPostsList({ posts, title, titleId, footer }: RecentPostsListProps) {
	const [view, setView] = useState<ViewMode>("grid");

	return (
		<div className="space-y-4.5">
			<SectionTitle
				id={titleId}
				action={
					<div className="hidden lg:block">
						<ViewToggle value={view} onChange={setView} />
					</div>
				}
			>
				{title}
			</SectionTitle>

			<PostViewSwap posts={posts} view={view} />

			{footer}
		</div>
	);
}
