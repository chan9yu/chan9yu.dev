import { cn } from "@dev-blog/ui";
import { ArrowUpRight } from "lucide-react";

import { PageHeader } from "../../../shared/components/doc/page-header";
import { usePresentation } from "../../../shared/lib/presentation";
import { allPostsLink, type BlogPost, posts } from "../content/posts";

const FOCUS_RING_CLASS = "focus-visible:outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2";

type PostDateProps = {
	date: string;
	className: string;
};

function PostDate({ date, className }: PostDateProps) {
	return (
		<time dateTime={date.replaceAll(".", "-")} className={className}>
			{date}
		</time>
	);
}

type WindowPostProps = {
	post: BlogPost;
};

function WindowPost({ post }: WindowPostProps) {
	return (
		<a href={post.href} target="_blank" rel="noreferrer" className={cn("rounded-8 flex gap-2.5 p-2", FOCUS_RING_CLASS)}>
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

type ScreenPostProps = {
	post: BlogPost;
};

function ScreenPost({ post }: ScreenPostProps) {
	return (
		<a
			href={post.href}
			target="_blank"
			rel="noreferrer"
			className={cn("rounded-8 flex gap-3 py-3.5", FOCUS_RING_CLASS)}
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

export default function PostsPage() {
	const isScreen = usePresentation() === "screen";

	return (
		<div className={cn("flex flex-col break-keep", isScreen ? "gap-3.5 px-4 pt-1 pb-6" : "px-10 pt-7 pb-6")}>
			{!isScreen && <PageHeader icon="posts" title="글" />}
			<ul className={cn("flex flex-col", isScreen ? "rounded-24 bg-bg-default px-4 py-1" : "pt-4")}>
				{posts.map((post) => (
					<li key={post.href} className={cn(isScreen && "border-border-subtle border-b last:border-b-0")}>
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
						"rounded-6 inline-flex items-center gap-1",
						isScreen ? "text-label-lg text-text-primary h-12" : "text-label-md text-text-secondary",
						FOCUS_RING_CLASS
					)}
				>
					{allPostsLink.label}
					<ArrowUpRight aria-hidden size={16} nonScalingStroke />
				</a>
			</div>
		</div>
	);
}
