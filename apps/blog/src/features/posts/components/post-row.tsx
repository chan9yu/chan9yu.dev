import { cn } from "@dev-blog/ui";
import Link from "next/link";

import { Thumbnail } from "@/shared/components/thumbnail";
import { formatDate } from "@/shared/lib/format/format-date";
import { getPostLinkProps } from "@/shared/lib/post-link";
import type { ListedPost } from "@/shared/types/post";

import { PostMetaRow } from "./post-meta-row";

type PostRowProps = {
	post: ListedPost;
	eager?: boolean;
};

export function PostRow({ post, eager = false }: PostRowProps) {
	return (
		<Link
			{...getPostLinkProps(post)}
			className={cn(
				"grid grid-post-row items-stretch gap-5 p-4.5",
				"rounded-16 border border-border-subtle bg-bg-default",
				"transition-colors hover:border-border-strong",
				"focus-visible:border-focus-ring focus-visible:ring-1",
				"focus-visible:ring-focus-ring focus-visible:outline-none focus-visible:ring-inset"
			)}
		>
			<Thumbnail
				src={post.thumbnail}
				sizes="(max-width: 1023px) 100vw, 260px"
				eager={eager}
				rounded
				className="lg:aspect-auto lg:h-full"
			/>

			<div className="flex min-w-0 flex-col gap-2">
				<h3 className="line-clamp-2 text-body-strong text-pretty text-text-primary">{post.title}</h3>
				<time className="text-caption-md text-text-tertiary tabular-nums" dateTime={post.date}>
					{formatDate(post.date)}
				</time>
				<p className="line-clamp-2 text-small-md text-pretty text-text-secondary">{post.description}</p>
				<PostMetaRow post={post} />
			</div>
		</Link>
	);
}
