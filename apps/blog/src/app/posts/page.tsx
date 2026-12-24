import type { Metadata } from "next";

import { TagFilteredPosts } from "@/features/posts/components/tag-filtered-posts";
import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { resolvePostThumbnails } from "@/features/posts/server/resolve-thumbnail";
import { Container } from "@/shared/components/container";
import { PageHeader } from "@/shared/components/page-header";
import { getTagCounts } from "@/shared/lib/tags/get-tag-counts";
import { buildMetadata } from "@/shared/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
	title: "프론트엔드 개발 글 모음",
	description:
		"React 렌더링과 테스트, WebRTC 연결, 프론트엔드 시스템 설계를 다룬 글을 최신순으로 모았습니다. 태그를 선택하면 관심 있는 주제의 글만 볼 수 있습니다.",
	path: "/posts"
});

export default function PostsPage() {
	const basePosts = getListedPosts();
	const allTags = getTagCounts(basePosts);
	const resolvedPosts = resolvePostThumbnails(basePosts);

	return (
		<Container>
			<div className="pt-10 w420:pt-16 short:pt-6">
				<PageHeader title="포스트" description="개발하면서 배운 것들을 기록합니다" isUnderlined />
				<TagFilteredPosts posts={resolvedPosts} tags={allTags} />
			</div>
		</Container>
	);
}
