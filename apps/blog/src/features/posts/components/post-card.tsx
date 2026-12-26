import { cn } from "@chan9yu/ui";
import Link from "next/link";

import { Thumbnail } from "@/shared/components/thumbnail";
import { formatDate } from "@/shared/lib/format/format-date";
import { getPostLinkProps } from "@/shared/lib/post-link";
import type { ListedPost } from "@/shared/types/post";

import { PostMetaRow } from "./post-meta-row";

type PostCardProps = {
	post: ListedPost;
	isEager?: boolean;
};

export function PostCard({ post, isEager = false }: PostCardProps) {
	return (
		<Link
			{...getPostLinkProps(post)}
			className={cn(
				"group flex h-full flex-col overflow-hidden",
				"rounded-16 border border-border-subtle bg-bg-default",
				"transition-colors hover:border-border-strong",
				"focus-visible:border-focus-ring focus-visible:inset-ring-1",
				"focus-visible:inset-ring-focus-ring focus-visible:outline-hidden"
			)}
		>
			<Thumbnail
				src={post.thumbnail}
				isEager={isEager}
				sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 33vw"
			/>
			<div className="flex flex-1 flex-col gap-2 p-4.5">
				<h3
					className={cn(
						"line-clamp-2 text-body-strong text-pretty text-text-primary",
						"transition-colors group-hover:text-accent-default"
					)}
				>
					{post.title}
				</h3>
				<time className="text-caption-md text-text-tertiary tabular-nums" dateTime={post.date}>
					{formatDate(post.date)}
				</time>
				<p className="line-clamp-3 text-small-md text-pretty text-text-secondary">{post.description}</p>
				<div className="mt-auto pt-2">
					<PostMetaRow post={post} />
				</div>
			</div>
		</Link>
	);
}
