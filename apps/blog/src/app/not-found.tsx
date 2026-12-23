import { Button, cn } from "@dev-blog/ui";
import Link from "next/link";

import { RECENT_POST_LIMIT } from "@/features/layout/constants/not-found";
import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { Container } from "@/shared/components/container";
import { SidebarTitle } from "@/shared/components/sidebar-title";
import { formatDate } from "@/shared/lib/format/format-date";

export { NOT_FOUND_METADATA as metadata } from "@/shared/seo/build-metadata";

export default function NotFound() {
	const recentPosts = getPublicPosts().slice(0, RECENT_POST_LIMIT);

	return (
		<Container>
			<div className="space-y-25 pt-10">
				<div>
					<p className="mb-3 font-mono text-mono-md text-text-secondary">404 NOT FOUND</p>
					<h1 className="mb-4 text-h2-sm text-text-primary w500:text-h2-md">찾으시는 페이지가 없습니다</h1>
					<p className="mb-8 text-body-md text-text-secondary">
						주소가 바뀌었거나 삭제된 글일 수 있습니다. 아래에서 다시 찾아보세요.
					</p>
					<div className="flex flex-wrap gap-2">
						<Button as={Link} href="/" size="md">
							홈으로
						</Button>
						<Button as={Link} href="/posts" size="md" kind="gray">
							전체 포스트
						</Button>
					</div>
				</div>
				{recentPosts.length > 0 && (
					<section aria-labelledby="not-found-recent" className="w-full">
						<SidebarTitle id="not-found-recent">최근 글</SidebarTitle>
						<ul>
							{recentPosts.map((post) => (
								<li key={post.slug}>
									<Link
										href={`/posts/${post.slug}`}
										className={cn(
											"flex min-h-11 items-center justify-between gap-4 py-3",
											"border-b border-border-subtle text-text-primary",
											"transition-colors hover:text-accent-default focus-visible:control-focus"
										)}
									>
										<span className="line-clamp-2 text-label-md">{post.title}</span>
										<time className="shrink-0 text-caption-md text-text-tertiary tabular-nums" dateTime={post.date}>
											{formatDate(post.date)}
										</time>
									</Link>
								</li>
							))}
						</ul>
					</section>
				)}
			</div>
		</Container>
	);
}
