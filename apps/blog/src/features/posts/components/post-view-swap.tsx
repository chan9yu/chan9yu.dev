import { cn } from "@dev-blog/ui";
import type { CSSProperties } from "react";

import type { ListedPost } from "@/shared/types/post";

import { EAGER_THUMBNAIL_COUNT } from "../constants/post-list";
import type { ViewMode } from "../types/view-mode";
import { PostCard } from "./post-card";
import { PostRow } from "./post-row";

type PostViewSwapProps = {
	posts: ListedPost[];
	view: ViewMode;
};

export function PostViewSwap({ posts, view }: PostViewSwapProps) {
	const PostItem = view === "list" ? PostRow : PostCard;

	return (
		<>
			<span role="status" aria-live="polite" className="sr-only">
				{view === "list" ? "리스트 보기로 전환됨" : "격자 보기로 전환됨"}
			</span>
			<div
				key={view}
				data-view-swap=""
				className={cn(view === "list" ? "flex flex-col gap-3" : "grid grid-cards gap-3.5 lg:gap-4")}
			>
				{posts.map((post, index) => (
					<div key={post.slug} data-card-reveal="" style={{ "--card-index": index } as CSSProperties}>
						<PostItem post={post} isEager={index < EAGER_THUMBNAIL_COUNT} />
					</div>
				))}
			</div>
		</>
	);
}
