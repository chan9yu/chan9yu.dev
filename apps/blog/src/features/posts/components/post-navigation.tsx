import type { AdjacentPosts } from "@/shared/types/post";

import { PostNavigationLink } from "./post-navigation-link";

type PostNavigationProps = {
	adjacent: AdjacentPosts;
};

export function PostNavigation({ adjacent }: PostNavigationProps) {
	const { prev, next } = adjacent;

	if (!prev && !next) {
		return null;
	}

	return (
		<nav aria-label="이전/다음 포스트" className="mt-14 grid grid-cols-1 gap-3 lg:grid-cols-2">
			{prev ? <PostNavigationLink direction="prev" post={prev} /> : <div aria-hidden />}
			{next ? <PostNavigationLink direction="next" post={next} /> : <div aria-hidden />}
		</nav>
	);
}
