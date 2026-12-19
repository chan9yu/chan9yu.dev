import { ArrowUpRight } from "lucide-react";

import type { BlogPost } from "../content/posts";
import { PostDate } from "./post-date";

type WindowPostProps = {
	post: BlogPost;
};

export function WindowPost({ post }: WindowPostProps) {
	return (
		<a
			href={post.href}
			target="_blank"
			rel="noreferrer"
			className="flex gap-2.5 rounded-8 p-2 focus-visible:control-focus"
		>
			<span className="flex h-5 w-4 shrink-0 items-center justify-center">
				<ArrowUpRight aria-hidden className="text-text-tertiary" size={16} nonScalingStroke />
			</span>
			<span className="flex min-w-0 flex-1 flex-col gap-0.5">
				<span className="text-label-md text-text-primary">{post.title}</span>
				<PostDate date={post.date} className="text-caption-md text-text-tertiary" />
			</span>
		</a>
	);
}
