import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { SubmitEvent } from "react";
import { expect, test, vi } from "vitest";

import { Button } from "./button";

test("type을 생략한 버튼은 폼을 제출하지 않고 submit 버튼만 제출한다", async () => {
	const handleSubmit = vi.fn((event: SubmitEvent<HTMLFormElement>) => event.preventDefault());
	render(
		<form onSubmit={handleSubmit}>
			<Button>취소</Button>
			<Button type="submit">저장</Button>
		</form>
	);

	await userEvent.click(screen.getByRole("button", { name: "취소" }));
	expect(handleSubmit).not.toHaveBeenCalled();

	await userEvent.click(screen.getByRole("button", { name: "저장" }));
	expect(handleSubmit).toHaveBeenCalledTimes(1);
});

test("처리 중에는 앞 아이콘을 숨기고 다시 눌러도 제출하지 않으며 키보드 초점을 잃지 않는다", async () => {
	const user = userEvent.setup();
	const handleSubmit = vi.fn((event: SubmitEvent<HTMLFormElement>) => event.preventDefault());
	const { rerender } = render(
		<form onSubmit={handleSubmit}>
			<Button type="submit" leadingIcon={<span>아이콘</span>}>
				저장
			</Button>
		</form>
	);
	await user.tab();
	rerender(
		<form onSubmit={handleSubmit}>
			<Button type="submit" isLoading leadingIcon={<span>아이콘</span>}>
				저장
			</Button>
		</form>
	);
	const button = screen.getByRole("button", { name: "저장", busy: true });
	expect(button).toHaveFocus();
	expect(button).toHaveAttribute("aria-disabled", "true");
	await user.keyboard("{Enter}");
	expect(handleSubmit).not.toHaveBeenCalled();
	expect(screen.queryByText("아이콘")).not.toBeInTheDocument();
});

test("링크로 쓰면 목적지를 유지하고 버튼의 기본 type을 붙이지 않는다", () => {
	render(
		<Button as="a" href="/posts">
			전체 글
		</Button>
	);
	const link = screen.getByRole("link", { name: "전체 글" });
	expect(link).toHaveAttribute("href", "/posts");
	expect(link).not.toHaveAttribute("type");
});
