import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, beforeEach, expect, test, vi } from "vitest";

import { Tooltip } from "./tooltip";

beforeAll(() => {
	HTMLElement.prototype.showPopover = function showPopover() {};
});

beforeEach(() => {
	vi.useFakeTimers({ shouldAdvanceTime: true });
});

afterEach(() => {
	vi.useRealTimers();
});

test("말풍선으로 포인터를 옮겨도 열려 있고 Esc로 닫으면 기존 설명만 남는다", async () => {
	const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
	render(
		<>
			<span id="note">주소</span>
			<Tooltip message="링크 복사">
				<button aria-describedby="note">복사</button>
			</Tooltip>
		</>
	);
	const button = screen.getByRole("button");
	await user.hover(button);
	await act(() => vi.advanceTimersByTimeAsync(500));
	await user.hover(screen.getByRole("tooltip", { hidden: true }));
	await act(() => vi.advanceTimersByTimeAsync(200));
	expect(button).toHaveAccessibleDescription("주소 링크 복사");
	await user.keyboard("{Escape}");
	expect(screen.queryByRole("tooltip", { hidden: true })).not.toBeInTheDocument();
	expect(button).toHaveAccessibleDescription("주소");
});

test("키보드 초점으로는 기다리지 않고 바로 열린다", async () => {
	const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
	render(
		<Tooltip message="링크 복사">
			<button>복사</button>
		</Tooltip>
	);
	await user.tab();
	expect(screen.getByRole("button")).toHaveAccessibleDescription("링크 복사");
});
