import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { Dialog } from "./dialog";

function showModal(this: HTMLDialogElement) {
	this.open = true;
}

function prepareDialog(element: HTMLDialogElement | null) {
	// jsdom에는 showModal이 없어 이 대화상자에서만 열림 상태를 재현한다
	if (element) element.showModal = showModal;
}

test("외부 ref를 연결해도 대화상자가 열리고 같은 요소를 가리킨다", () => {
	let externalDialog: HTMLDialogElement | null = null;

	const handleRef = (element: HTMLDialogElement | null) => {
		externalDialog = element;
		prepareDialog(element);
	};

	render(<Dialog open ref={handleRef} onClose={vi.fn()} aria-label="검색" />);
	const dialog = screen.getByRole("dialog", { name: "검색" });
	expect(dialog).toHaveAttribute("open");
	expect(externalDialog).toBe(dialog);
});

test("마지막 항목이 summary이면 Tab으로 펼치기 버튼에 도달한 뒤 처음으로 돌아간다", async () => {
	const user = userEvent.setup();
	render(
		<Dialog open ref={prepareDialog} onClose={vi.fn()} aria-label="안내">
			<button type="button">닫기</button>
			<details>
				<summary>자세히 보기</summary>
				설명
			</details>
		</Dialog>
	);
	const close = screen.getByRole("button", { name: "닫기" });
	const summary = screen.getByText("자세히 보기");
	// jsdom에는 레이아웃과 checkVisibility가 없어 보이는 두 요소에만 지정한다
	close.checkVisibility = () => true;
	summary.checkVisibility = () => true;

	await user.tab();
	expect(close).toHaveFocus();
	await user.tab();
	expect(summary).toHaveFocus();
	await user.tab();
	expect(close).toHaveFocus();
});
