import { cn } from "@dev-blog/ui";
import { ArrowUpRight } from "lucide-react";

import { usePresentation } from "../../lib/presentation";

export interface Bookmark {
	href: string;
	title: string;
	source: string;
	date: string;
}

type BookmarkListProps = {
	bookmarks: readonly Bookmark[];
};

export function BookmarkList({ bookmarks }: BookmarkListProps) {
	const presentation = usePresentation();
	const isScreen = presentation === "screen";

	return (
		<ul className={cn("flex flex-col pt-1", !isScreen && "gap-2")}>
			{bookmarks.map((bookmark) => (
				<li key={bookmark.href}>
					<a
						href={bookmark.href}
						target="_blank"
						rel="noreferrer"
						className={cn(
							"flex items-center gap-3",
							"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
							isScreen ? "border-t border-border-subtle py-3" : "rounded-12 border border-border-default px-4 py-3.5"
						)}
					>
						<span className="flex min-w-0 flex-1 flex-col gap-0.5">
							<span className="text-label-md text-text-primary">{bookmark.title}</span>
							<span className="text-caption-md text-text-tertiary">
								{bookmark.source}, {bookmark.date}
							</span>
						</span>
						<ArrowUpRight
							aria-hidden
							className="shrink-0 text-text-tertiary"
							size={16}
							nonScalingStroke
							strokeWidth={2}
						/>
					</a>
				</li>
			))}
		</ul>
	);
}
