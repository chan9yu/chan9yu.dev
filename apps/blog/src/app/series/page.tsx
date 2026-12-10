import type { Metadata } from "next";

import { getPublicPosts } from "@/features/posts/server/get-public-posts";
import { SeriesCard } from "@/features/series/components/series-card";
import { getAllSeriesMeta } from "@/features/series/server/get-all-series-meta";
import { getAllSeries } from "@/features/series/utils/get-all-series";
import { Container } from "@/shared/components/container";
import { EmptyState } from "@/shared/components/empty-state";
import { PageHeader } from "@/shared/components/page-header";
import { buildMetadata } from "@/shared/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
	title: "프론트엔드 개발 시리즈",
	description:
		"WebRTC로 화상 통화를 구현하고 RADIO로 검색창과 채팅 앱을 설계한 연재 글을 순서대로 읽어 보세요. AI 에이전트와 함께 개발한 경험도 담았습니다.",
	path: "/series"
});

export default function SeriesHubPage() {
	const series = getAllSeries(getPublicPosts(), getAllSeriesMeta());

	return (
		<Container>
			<div className="pt-10 pb-8 w420:pt-16 lg:pb-10 short:pt-6">
				<PageHeader title="시리즈" description="연재 중인 시리즈별로 포스트를 모아보세요" />

				{series.length === 0 ? (
					<EmptyState title="아직 시리즈가 없습니다." description="연재를 시작하면 여기에 모아 보여드립니다." />
				) : (
					<ul className="grid grid-series gap-3.5 lg:gap-4" aria-label="시리즈 목록">
						{series.map((item) => (
							<li key={item.slug} className="row-span-3 grid grid-rows-subgrid">
								<SeriesCard name={item.name} slug={item.slug} description={item.description} posts={item.posts} />
							</li>
						))}
					</ul>
				)}
			</div>
		</Container>
	);
}
