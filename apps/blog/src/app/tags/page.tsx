import type { Metadata } from "next";

import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { TagCard } from "@/features/tags/components/tag-card";
import { Container } from "@/shared/components/container";
import { EmptyState } from "@/shared/components/empty-state";
import { PageHeader } from "@/shared/components/page-header";
import { getTagCounts } from "@/shared/lib/tags/get-tag-counts";
import { buildMetadata } from "@/shared/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
	title: "주제별 태그 모음",
	description:
		"이 블로그에서 다룬 기술과 프로젝트를 태그별로 정리했습니다. 태그마다 글이 몇 편인지 확인하고 같은 주제로 쓴 글을 모아 읽어 보세요.",
	path: "/tags"
});

export default function TagsHubPage() {
	const tags = getTagCounts(getListedPosts());

	return (
		<Container>
			<div className="pt-10 pb-8 w420:pt-16 lg:pb-10 short:pt-6">
				<PageHeader title="태그" description="모든 태그를 한눈에 확인하세요" />

				{tags.length === 0 ? (
					<EmptyState title="아직 태그가 없습니다." description="글이 쌓이면 주제별로 모아 보여드립니다." />
				) : (
					<ul className="grid grid-tags gap-3" aria-label="태그 목록">
						{tags.map((item) => (
							<li key={item.slug}>
								<TagCard tag={item.tag} slug={item.slug} count={item.count} />
							</li>
						))}
					</ul>
				)}
			</div>
		</Container>
	);
}
