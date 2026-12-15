import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";

import { Dialog } from "./dialog";
import { DialogTitle } from "./dialog-title";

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

test("DialogTitle을 넣으면 그 제목이 대화상자의 이름이 된다", () => {
	render(
		<Dialog open ref={prepareDialog} onClose={vi.fn()}>
			<DialogTitle>목차</DialogTitle>
		</Dialog>
	);

	expect(screen.getByRole("dialog", { name: "목차" })).toBeInTheDocument();
});

test("finalFocusRef가 가리키는 요소가 있으면 닫힐 때 열었던 버튼 대신 그 요소로 초점을 옮긴다", () => {
	const finalFocusRef = createRef<HTMLButtonElement>();
	const tree = (open: boolean) => (
		<>
			<button type="button">목차 열기</button>
			<button type="button" ref={finalFocusRef}>
				고른 제목
			</button>
			<Dialog open={open} ref={prepareDialog} onClose={vi.fn()} finalFocusRef={finalFocusRef} aria-label="목차" />
		</>
	);
	const { rerender } = render(tree(false));
	screen.getByRole("button", { name: "목차 열기" }).focus();
	rerender(tree(true));

	fireEvent(screen.getByRole("dialog", { name: "목차" }), new Event("close"));

	expect(screen.getByRole("button", { name: "고른 제목" })).toHaveFocus();
});
