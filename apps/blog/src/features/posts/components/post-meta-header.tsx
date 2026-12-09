import { cn } from "@dev-blog/ui";
import { Calendar, Clock } from "lucide-react";
import type { ReactNode } from "react";

import { TagChip } from "@/shared/components/tag-chip";
import { formatDate } from "@/shared/lib/format/format-date";
import type { PostSummary } from "@/shared/types/post";

type PostMetaHeaderProps = {
	post: PostSummary;
	shareSlot?: ReactNode;
	viewCounterSlot?: ReactNode;
};

export function PostMetaHeader({ post, shareSlot, viewCounterSlot }: PostMetaHeaderProps) {
	return (
		<header className="mb-10 sm:mb-14">
			<h1 className="mb-4.5 text-h2-md text-balance break-keep text-text-primary">{post.title}</h1>
			<p className="mb-4.5 text-lead-sm text-pretty break-keep text-text-secondary">{post.description}</p>

			<div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-caption-md text-text-tertiary">
				<time dateTime={post.date} className="flex items-center gap-1.5 tabular-nums">
					<Calendar className="size-3.25" aria-hidden />
					발행일 {formatDate(post.date)}
				</time>
				<span className="flex items-center gap-1.5 tabular-nums">
					<Clock className="size-3.25" aria-hidden />
					읽는 시간 {post.readingTimeMinutes}분
				</span>
				{viewCounterSlot}
			</div>

			<div
				className={cn(
					"mt-4.5 flex flex-col items-start gap-3 border-b border-border-subtle pb-7",
					"sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
				)}
			>
				{post.tags.length > 0 && (
					<ul className="flex flex-wrap gap-1.5" aria-label="태그">
						{post.tags.map((tag) => (
							<li key={tag}>
								<TagChip tag={tag} />
							</li>
						))}
					</ul>
				)}
				{shareSlot}
			</div>
		</header>
	);
}
