import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FormEvent } from "react";
import { expect, test, vi } from "vitest";

import { Input } from "./Input";

test("오류 상태면 오류 문구를 입력 칸의 설명에 더한다", () => {
	render(
		<>
			<p id="password-hint">네 자리 숫자</p>
			<Input aria-label="비밀번호" aria-describedby="password-hint" invalid errorMessage="다시 입력해 주세요." />
		</>
	);

	const input = screen.getByRole("textbox", { name: "비밀번호" });

	expect(input).toBeInvalid();
	expect(input).toHaveAccessibleDescription("네 자리 숫자 다시 입력해 주세요.");
});

test("inset의 이름표가 입력 칸의 이름이 된다", () => {
	render(<Input variant="inset" label="이메일" />);

	expect(screen.getByRole("textbox", { name: "이메일" })).toBeInTheDocument();
});

test("확인 버튼을 누르면 입력한 값으로 폼을 제출한다", async () => {
	const handleSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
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
