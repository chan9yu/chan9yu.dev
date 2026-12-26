import { cn } from "@chan9yu/ui";
import Link from "next/link";

import { Thumbnail } from "@/shared/components/thumbnail";
import { formatDate } from "@/shared/lib/format/format-date";
import { getPostLinkProps } from "@/shared/lib/post-link";
import type { ListedPost } from "@/shared/types/post";

import { PostMetaRow } from "./post-meta-row";

type PostRowProps = {
	post: ListedPost;
	isEager?: boolean;
};

export function PostRow({ post, isEager = false }: PostRowProps) {
	return (
		<Link
			{...getPostLinkProps(post)}
			className={cn(
				"group grid grid-post-row items-stretch gap-5 p-4.5",
				"rounded-16 border border-border-subtle bg-bg-default",
				"transition-colors hover:border-border-strong",
				"focus-visible:border-focus-ring focus-visible:inset-ring-1",
				"focus-visible:inset-ring-focus-ring focus-visible:outline-hidden"
			)}
		>
			<Thumbnail
				src={post.thumbnail}
				sizes="(max-width: 1023px) 100vw, 260px"
				isEager={isEager}
				isRounded
				className="lg:aspect-auto lg:h-full"
			/>

			<div className="flex min-w-0 flex-col gap-2">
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
				<p className="line-clamp-2 text-small-md text-pretty text-text-secondary">{post.description}</p>
				<PostMetaRow post={post} />
			</div>
		</Link>
	);
}
