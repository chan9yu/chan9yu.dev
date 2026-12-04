import Link from "next/link";

import { formatDate } from "@/shared/lib/format/format-date";
import { getPostLinkProps } from "@/shared/lib/post-link";
import type { ListedPost } from "@/shared/types/post";

import { PostMetaRow } from "./post-meta-row";
import { Thumbnail } from "./thumbnail";

const IMAGE_SIZES = "(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 33vw";

type PostCardProps = {
	post: ListedPost;
	eager?: boolean;
};

export function PostCard({ post, eager = false }: PostCardProps) {
	return (
		<Link
			{...getPostLinkProps(post)}
			className="group bg-card border-border-subtle hover:border-accent/40 focus-visible:ring-ring flex h-full flex-col overflow-hidden rounded-lg border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
		>
			<Thumbnail src={post.thumbnail} sizes={IMAGE_SIZES} eager={eager} />

			<div className="flex flex-1 flex-col gap-2 p-4.5">
				<h3 className="text-card-foreground group-hover:text-accent tracking-flat line-clamp-2 text-base leading-normal font-bold text-pretty transition-colors">
					{post.title}
				</h3>
				<time className="text-muted-foreground text-12 block tabular-nums" dateTime={post.date}>
					{formatDate(post.date)}
				</time>
				<p className="text-muted-foreground leading-body text-13 line-clamp-3 text-pretty">{post.description}</p>
				<PostMetaRow post={post} className="mt-auto pt-3" />
			</div>
		</Link>
	);
}
