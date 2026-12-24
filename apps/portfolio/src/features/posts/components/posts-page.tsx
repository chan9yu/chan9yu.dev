import { cn } from "@dev-blog/ui";
import { ArrowUpRight } from "lucide-react";

import { PageHeader } from "../../../shared/components/doc/page-header";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import { allPostsLink, posts } from "../content/posts";
import { ScreenPost } from "./screen-post";
import { WindowPost } from "./window-post";

export function PostsPage() {
	const isScreen = usePresentation() === "screen";

	return (
		<div className={cn("flex flex-col break-keep", isScreen ? "gap-3.5 px-4 pt-1 pb-6" : "px-10 pt-7 pb-6")}>
			{!isScreen && <PageHeader icon="posts" title="글" />}
			<ul className={cn("flex flex-col", isScreen ? "rounded-24 bg-bg-default px-4 py-1" : "pt-4")}>
				{posts.map((post) => (
					<li key={post.href} className={cn(isScreen && "border-b border-border-subtle last:border-b-0")}>
						{isScreen ? <ScreenPost post={post} /> : <WindowPost post={post} />}
					</li>
				))}
			</ul>
			<div className={isScreen ? "pt-2" : "px-2 pt-3.5"}>
				<a
					href={allPostsLink.href}
					target="_blank"
					rel="noreferrer"
					className={cn(
						"inline-flex items-center gap-1 rounded-6 focus-visible:control-focus",
						isScreen ? "h-12 text-label-lg text-text-primary" : "text-label-md text-text-secondary"
					)}
				>
					{allPostsLink.label}
					<ArrowUpRight aria-hidden size={16} nonScalingStroke />
				</a>
			</div>
		</div>
	);
}
