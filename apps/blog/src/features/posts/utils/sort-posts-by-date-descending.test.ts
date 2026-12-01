import { describe, expect, it } from "vitest";

import type { PostSummary } from "@/shared/types/post";

import { sortPostsByDateDescending } from "./sort-posts-by-date-descending";

const makePost = (slug: string, date: string): PostSummary => ({
	title: "테스트 포스트",
	description: "테스트용 포스트 설명입니다.",
	slug,
	date,
	private: false,
	tags: [],
	thumbnail: null,
	series: null,
	seriesOrder: null,
	readingTimeMinutes: 1
});

describe("sortPostsByDateDescending", () => {
	it("원본 순서를 유지하고 최신 글부터 반환한다", () => {
		const posts = [makePost("old", "2026-01-01"), makePost("new", "2026-04-01"), makePost("mid", "2026-02-15")];
		const sorted = sortPostsByDateDescending(posts);
		expect(sorted.map((post) => post.slug)).toEqual(["new", "mid", "old"]);
		expect(posts.map((post) => post.slug)).toEqual(["old", "new", "mid"]);
	});
});
