import Link from "next/link";

import { formatDate } from "@/shared/lib/format/format-date";
import { getPostLinkProps } from "@/shared/lib/post-link";
import type { ListedPost } from "@/shared/types/post";

import { PostMetaRow } from "./post-meta-row";
import { Thumbnail } from "./thumbnail";

type PostRowProps = {
	post: ListedPost;
	eager?: boolean;
};

export function PostRow({ post, eager = false }: PostRowProps) {
	return (
		<Link
			{...getPostLinkProps(post)}
			className="group bg-card border-border-subtle grid-post-row hover:border-accent/40 focus-visible:ring-ring grid items-stretch gap-3.5 rounded-lg border p-4.5 transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none lg:gap-5"
		>
			<Thumbnail
				src={post.thumbnail}
				sizes="(max-width: 1023px) 100vw, 260px"
				eager={eager}
				rounded
				className="lg:aspect-auto lg:h-full"
			/>

			<div className="min-w-0">
				<h3 className="text-card-foreground group-hover:text-accent tracking-flat line-clamp-2 text-base leading-normal font-bold text-pretty transition-colors">
					{post.title}
				</h3>
				<time className="text-muted-foreground text-chip mt-2 block tabular-nums" dateTime={post.date}>
					{formatDate(post.date)}
				</time>
				<p className="text-muted-foreground leading-body mt-2 line-clamp-2 text-sm text-pretty">{post.description}</p>
				<PostMetaRow post={post} className="mt-3" />
			</div>
		</Link>
	);
}
