import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FormEvent } from "react";
import { expect, test, vi } from "vitest";

import { Button } from "./Button";

test("type을 주지 않은 버튼은 폼 안에서 눌러도 폼을 제출하지 않는다", async () => {
	const handleSubmit = vi.fn((event: FormEvent) => event.preventDefault());
	render(
		<form onSubmit={handleSubmit}>
			<Button>취소</Button>
		</form>
	);

	await userEvent.click(screen.getByRole("button", { name: "취소" }));

	expect(handleSubmit).not.toHaveBeenCalled();
});
