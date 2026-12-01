/** @vitest-environment node */
import { describe, expect, it, vi } from "vitest";

import type { PostSummary } from "@/shared/types/post";

const makePost = (slug: string, isPrivate: boolean): PostSummary => ({
	title: `포스트 ${slug}`,
	description: `${slug} 설명입니다.`,
	slug,
	date: "2026-01-01",
	private: isPrivate,
	tags: [],
	thumbnail: null,
	series: null,
	seriesOrder: null,
	readingTimeMinutes: 1
});

const allPosts = [makePost("public-a", false), makePost("private-x", true)];

vi.mock("@/features/posts/server/get-all-posts", () => ({
	getAllPosts: ({ includePrivate }: { includePrivate?: boolean } = {}) =>
		includePrivate ? allPosts : allPosts.filter((post) => !post.private)
}));

vi.mock("@/features/posts/server/get-post-detail", () => ({
	getPostDetail: (slug: string) => ({
		...makePost(slug, slug === "private-x"),
		thumbnail: "/posts/missing/images/thumbnail.png"
	})
}));

const { generateMetadata, generateStaticParams } = await import("./post-detail-page");

describe("포스트 상세 generateStaticParams", () => {
	it("private 글도 prerender 대상에 넣어 dynamicParams가 닫힌 뒤에도 직접 URL이 열리게 한다", () => {
		expect(generateStaticParams().map((param) => param.slug)).toEqual(["public-a", "private-x"]);
	});
});

describe("포스트 상세 메타데이터", () => {
	it("글의 썸네일 파일이 없으면 제목으로 공유 카드를 만든다", async () => {
		const meta = await generateMetadata({ params: Promise.resolve({ slug: "public-a" }) });
		const url = `/og?title=${encodeURIComponent("포스트 public-a")}`;
		expect(meta.openGraph?.images).toMatchObject([{ url }]);
		expect(meta.twitter?.images).toMatchObject([{ url }]);
	});

	it("주소로 직접 읽을 수 있는 비공개 글도 색인에서 제외한다", async () => {
		const meta = await generateMetadata({ params: Promise.resolve({ slug: "private-x" }) });
		expect(meta.robots).toEqual({ index: false, follow: false });
	});
});
