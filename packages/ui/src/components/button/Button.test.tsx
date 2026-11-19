import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { SubmitEvent } from "react";
import { expect, test, vi } from "vitest";

import { Button } from "./Button";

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
