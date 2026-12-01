import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";

import type { SearchPost } from "../types/search-post";
import { SearchModal } from "./search-modal";

vi.mock("next/link", () => ({
	default: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />
}));

const posts: SearchPost[] = [
	{
		date: "2026-01-01",
		slug: "react-19-features",
		title: "React 19 새로운 기능 정리",
		description: "useOptimistic, useActionState 훅 소개",
		tags: ["react", "hooks"]
	},
	{
		date: "2026-01-01",
		slug: "typescript-strict",
		title: "TypeScript strict mode 가이드",
		description: "any 제거와 타입 안전성 확보",
		tags: ["typescript"]
	},
	{
		date: "2026-01-01",
		slug: "tailwind-tokens",
		title: "Tailwind 4 Semantic 토큰",
		description: "디자인 시스템 토큰 설계",
		tags: ["tailwind"]
	}
];

describe("SearchModal", () => {
	it("열면 검색 입력창에 포커스가 간다", async () => {
		render(<SearchModal open onOpenChange={vi.fn()} posts={posts} />);
		const input = await screen.findByLabelText("검색어");
		expect(input).toHaveFocus();
	});

	it("검색어가 없으면 인기 태그와 최근 글, 전체 글 수를 보여준다", async () => {
		render(<SearchModal open onOpenChange={vi.fn()} posts={posts} />);
		expect(await screen.findByRole("heading", { name: /인기 태그/ })).toBeInTheDocument();
		expect(screen.getByRole("heading", { name: /최근 포스트/ })).toBeInTheDocument();
		expect(screen.getByText(new RegExp(`총 ${posts.length}개`))).toBeInTheDocument();
	});

	it("결과가 없을 때 검색어를 되짚어 안내한다", async () => {
		const user = userEvent.setup();
		render(<SearchModal open onOpenChange={vi.fn()} posts={posts} />);

		const input = await screen.findByLabelText("검색어");
		await user.type(input, "zzzzzzzzzz");

		expect(await screen.findByText(/"zzzzzzzzzz"에 해당하는 글이 없습니다/)).toBeInTheDocument();
	});

	it("검색 결과를 누르면 검색창이 닫힌다", async () => {
		const user = userEvent.setup();
		const handleOpenChange = vi.fn();
		render(<SearchModal open onOpenChange={handleOpenChange} posts={posts} />);

		const input = await screen.findByLabelText("검색어");
		await user.type(input, "react");

		const link = await screen.findByRole("link", { name: /React 19 새로운 기능/ });
		await user.click(link);

		expect(handleOpenChange).toHaveBeenCalledWith(false);
	});

	it("Escape 키로 검색창을 닫는다", async () => {
		const user = userEvent.setup();
		const handleOpenChange = vi.fn();
		render(<SearchModal open onOpenChange={handleOpenChange} posts={posts} />);

		await screen.findByLabelText("검색어");
		await user.keyboard("{Escape}");

		expect(handleOpenChange).toHaveBeenCalledWith(false);
	});

	it("위아래 방향키로 추천 링크를 순환한다", async () => {
		const user = userEvent.setup();
		render(<SearchModal open onOpenChange={vi.fn()} posts={posts} />);
		const input = await screen.findByLabelText("검색어");
		const links = screen.getAllByRole("link");
		await user.keyboard("{ArrowUp}");
		expect(input).toHaveFocus();
		await user.keyboard("{ArrowDown}");
		expect(links[0]).toHaveFocus();
		await user.keyboard("{ArrowUp}");
		expect(links.at(-1)).toHaveFocus();
		await user.keyboard("{ArrowDown}");
		expect(links[0]).toHaveFocus();
	});

	it("검색 후 아래 방향키를 누르면 첫 결과에 초점이 간다", async () => {
		const user = userEvent.setup();
		render(<SearchModal open onOpenChange={vi.fn()} posts={posts} />);
		await user.type(await screen.findByLabelText("검색어"), "react");
		const firstLink = await screen.findByRole("link", { name: /React 19 새로운 기능/ });
		await user.keyboard("{ArrowDown}");
		expect(firstLink).toHaveFocus();
	});
});
