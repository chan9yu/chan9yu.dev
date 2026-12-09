import type { RelatedPost } from "@/shared/types/post";

import { PostCard } from "./post-card";
import { SectionTitle } from "./section-title";

type RelatedPostsProps = {
	posts: RelatedPost[];
};

export function RelatedPosts({ posts }: RelatedPostsProps) {
	if (posts.length === 0) return null;

	return (
		<section aria-labelledby="related-posts-title" className="mt-12 flex flex-col gap-4 sm:mt-16">
			<SectionTitle id="related-posts-title" size="sm">
				이런 글도 읽어보세요
			</SectionTitle>
			<div className="grid grid-cols-1 gap-3 w480:grid-cols-2 lg:grid-cols-3">
				{posts.slice(0, 3).map((post) => (
					<PostCard key={post.slug} post={post} />
				))}
			</div>
		</section>
	);
}
