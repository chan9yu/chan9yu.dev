import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { SubmitEvent } from "react";
import { expect, test, vi } from "vitest";

import { Input } from "./input";

test("오류 상태면 오류 문구를 입력 칸의 설명에 더한다", () => {
	render(
		<>
			<p id="password-hint">네 자리 숫자</p>
			<Input aria-label="비밀번호" aria-describedby="password-hint" isInvalid errorMessage="다시 입력해 주세요." />
		</>
	);

	const input = screen.getByRole("textbox", { name: "비밀번호" });

	expect(input).toBeInvalid();
	expect(input).toHaveAccessibleDescription("네 자리 숫자 다시 입력해 주세요.");
});

test("확인 버튼을 누르면 입력한 값으로 폼을 제출한다", async () => {
	const handleSubmit = vi.fn((event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		return new FormData(event.currentTarget).get("password");
	});
	render(
		<form onSubmit={handleSubmit}>
			<Input aria-label="비밀번호" name="password" submitLabel="잠금 풀기" submitIcon={<svg />} />
		</form>
	);

	await userEvent.type(screen.getByRole("textbox", { name: "비밀번호" }), "1234");
	await userEvent.click(screen.getByRole("button", { name: "잠금 풀기" }));

	expect(handleSubmit).toHaveReturnedWith("1234");
});

test("inset 입력 칸은 오류가 사라져도 이름과 기존 설명을 유지한다", () => {
	const field = (isInvalid: boolean) => (
		<>
			<p id="hint">회사 주소</p>
			<Input
				variant="inset"
				id="email"
				label="이메일"
				aria-describedby="hint"
				isInvalid={isInvalid}
				errorMessage="형식 오류"
			/>
		</>
	);
	const { rerender } = render(field(true));
	const input = screen.getByLabelText("이메일");

	expect(input).toHaveAttribute("id", "email");
	expect(input).toHaveAccessibleDescription("회사 주소 형식 오류");

	rerender(field(false));
	expect(input).toHaveAccessibleDescription("회사 주소");
	expect(screen.queryByText("형식 오류")).not.toBeInTheDocument();
});
