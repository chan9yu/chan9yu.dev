import { cn } from "@dev-blog/ui";
import Link from "next/link";

import { formatDate } from "@/shared/lib/format/format-date";
import type { PostSummary } from "@/shared/types/post";

type PopularPostsProps = {
	posts: PostSummary[];
};

export function PopularPosts({ posts }: PopularPostsProps) {
	if (posts.length === 0) {
		return <p className="text-small-md text-text-secondary">아직 포스트가 없습니다.</p>;
	}

	return (
		<ul>
			{posts.map((post) => (
				<li key={post.slug}>
					<Link
						href={`/posts/${post.slug}`}
						className="group flex min-h-11 flex-col justify-center rounded-6 py-2 focus-visible:control-focus"
					>
						<div className="flex flex-col gap-1">
							<h3
								className={cn(
									"line-clamp-2 text-label-md text-text-primary",
									"transition-colors group-hover:text-accent-default"
								)}
							>
								{post.title}
							</h3>
							<time className="block text-caption-md text-text-tertiary tabular-nums" dateTime={post.date}>
								{formatDate(post.date)}
							</time>
						</div>
					</Link>
				</li>
			))}
		</ul>
	);
}
