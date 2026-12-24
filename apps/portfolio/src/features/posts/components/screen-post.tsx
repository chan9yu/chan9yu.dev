import { ArrowUpRight } from "lucide-react";

import type { BlogPost } from "../content/posts";
import { PostDate } from "./post-date";

type ScreenPostProps = {
	post: BlogPost;
};

export function ScreenPost({ post }: ScreenPostProps) {
	return (
		<a
			href={post.href}
			target="_blank"
			rel="noreferrer"
			className="flex gap-3 rounded-8 py-3.5 focus-visible:control-focus"
		>
			<span className="flex min-w-0 flex-1 flex-col gap-0.5">
				<span className="text-small-strong text-text-primary">{post.title}</span>
				<PostDate date={post.date} className="text-caption-md text-text-secondary" />
			</span>
			<span className="shrink-0 pt-1">
				<ArrowUpRight aria-hidden className="text-text-tertiary" size={16} nonScalingStroke />
			</span>
		</a>
	);
}
