import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { PostSummary } from "@/shared/types/post";

import { PostMetaHeader } from "./post-meta-header";

function makePost(overrides: Partial<PostSummary> = {}): PostSummary {
	return {
		slug: "post-sample",
		title: "샘플 포스트 제목",
		description: "샘플 포스트 설명 문장입니다.",
		date: "2026-04-20",
		tags: ["react", "nextjs"],
		private: false,
		thumbnail: null,
		series: null,
		seriesOrder: null,
		readingTimeMinutes: 5,
		...overrides
	};
}

describe("PostMetaHeader", () => {
	it("글 제목과 설명, 발행일을 표시한다", () => {
		render(<PostMetaHeader post={makePost({ title: "유니크 제목", description: "유니크 설명" })} />);

		expect(screen.getByRole("heading", { level: 1, name: "유니크 제목" })).toBeInTheDocument();
		expect(screen.getByText("유니크 설명")).toBeInTheDocument();
		const time = screen.getByText(/2026/, { selector: "time" });
		expect(time).toHaveAttribute("datetime", "2026-04-20");
	});

	it("태그마다 해당 태그 페이지로 연결한다", () => {
		render(<PostMetaHeader post={makePost({ tags: ["react", "testing"] })} />);

		const tagList = screen.getByRole("list", { name: "태그" });
		const links = within(tagList).getAllByRole("link");
		expect(links.map((link) => link.getAttribute("href"))).toEqual(["/tags/react", "/tags/testing"]);
	});

	it("한글 태그 href는 sitemap과 canonical이 쓰는 백분율 인코딩으로 나간다", () => {
		render(<PostMetaHeader post={makePost({ tags: ["항해99"] })} />);

		const link = screen.getByRole("link", { name: /항해99/ });
		expect(link).toHaveAttribute("href", `/tags/${encodeURIComponent("항해99")}`);
	});

	it("공백이 든 태그 href에 공백이 그대로 남지 않는다", () => {
		render(<PostMetaHeader post={makePost({ tags: ["Claude Code"] })} />);

		const link = screen.getByRole("link", { name: /Claude Code/ });
		expect(link).toHaveAttribute("href", "/tags/Claude%20Code");
	});

	it("태그가 없으면 태그 목록을 표시하지 않는다", () => {
		render(<PostMetaHeader post={makePost({ tags: [] })} />);

		expect(screen.queryByRole("list", { name: "태그" })).not.toBeInTheDocument();
	});
});
