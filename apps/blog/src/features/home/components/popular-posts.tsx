import { cn } from "@chan9yu/ui";
import { ChevronRight } from "lucide-react";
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
						className="group relative flex min-h-11 flex-col justify-center rounded-6 py-2 focus-visible:control-focus"
					>
						<ChevronRight
							aria-hidden
							className={cn(
								"absolute top-1/2 left-0 size-3.5 -translate-y-1/2 text-accent-default",
								"opacity-0 transition duration-base motion-safe:-translate-x-1.5",
								"motion-safe:group-hover:translate-x-0 motion-safe:group-hover:opacity-100"
							)}
						/>
						<div
							className={cn(
								"flex flex-col gap-1 transition-transform duration-base",
								"motion-safe:group-hover:translate-x-5"
							)}
						>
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
