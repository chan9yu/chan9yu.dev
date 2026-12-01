/** @vitest-environment node */
import { describe, expect, it, vi } from "vitest";

import type { PostSummary } from "@/shared/types/post";

const makePost = (slug: string, title: string, tags: string[]): PostSummary => ({
	title,
	description: `${slug} 설명입니다.`,
	slug,
	date: "2026-01-01",
	private: false,
	tags,
	thumbnail: null,
	series: null,
	seriesOrder: null,
	readingTimeMinutes: 1
});

const LONG_TITLE = "긴".repeat(200);

const posts: PostSummary[] = [
	makePost("react-render", "리액트 렌더링 파헤치기", ["react"]),
	makePost("react-fiber", "Fiber 구조 정리", ["react"]),
	makePost("webrtc-order", "WebRTC 연결 순서", ["webrtc"]),
	makePost("long-a", LONG_TITLE, ["장문"]),
	makePost("long-b", "짧은 제목", ["장문"])
];

vi.mock("@/features/posts/server/get-public-posts", () => ({ getPublicPosts: () => posts }));
vi.mock("@/features/posts/server/resolve-thumbnail", () => ({ resolvePostThumbnails: (list: PostSummary[]) => list }));

const { generateMetadata } = await import("./tag-detail-page");

const metadataFor = (tag: string) => generateMetadata({ params: Promise.resolve({ tag }) });

describe("태그 상세 generateMetadata", () => {
	it("description에 그 태그의 최신 글 제목을 담는다", async () => {
		const meta = await metadataFor("react");

		expect(meta.title).toBe("react 관련 글");
		expect(meta.description).toContain("리액트 렌더링 파헤치기");
		expect(meta.description).toContain("2편");
	});

	it("글 제목을 넣으면 160자를 넘길 때는 태그 이름과 글 수만 표시한다", async () => {
		const meta = await metadataFor("장문");
		expect(meta.description).toBe("장문 관련 글 2편입니다.");
	});

	it("글이 TAG_INDEX_MIN_POSTS 미만이면 noindex로 두되 링크는 따라가게 하고, 이상이면 막지 않는다", async () => {
		const under = await metadataFor("webrtc");
		const over = await metadataFor("react");

		expect(under.description).toContain("WebRTC 연결 순서");
		expect(under.robots).toEqual({ index: false, follow: true });
		expect(over.robots).toBeUndefined();
	});

	it("글이 없는 태그는 404 metadata를 돌려준다", async () => {
		const meta = await metadataFor("없는태그");

		expect(meta.title).toBe("페이지를 찾을 수 없습니다");
		expect(meta.robots).toEqual({ index: false, follow: false });
	});
});
