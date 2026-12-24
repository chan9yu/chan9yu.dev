"use client";

import type { ComponentProps, KeyboardEvent, MouseEvent, PointerEvent, RefObject } from "react";
import { useEffect, useId, useImperativeHandle, useRef } from "react";

import { DialogTitleContext } from "./internal/dialog-title-context";
import { getTabbables } from "./internal/get-tabbables";
import { unlockScroll } from "./internal/unlock-scroll";

export type DialogProps = Omit<ComponentProps<"dialog">, "open" | "onClose"> & {
	open: boolean;
	onClose: () => void;
	finalFocusRef?: RefObject<HTMLElement | null>;
	panelClassName?: string;
};

export function Dialog({
	ref,
	open,
	onClose,
	onClick,
	onPointerDown,
	onKeyDown,
	finalFocusRef,
	panelClassName,
	children,
	"aria-label": label,
	"aria-labelledby": labelledBy,
	...rest
}: DialogProps) {
	const titleId = useId();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const opener = useRef<Element | null>(null);
	const isPointerDownOnBackdrop = useRef(false);

	useImperativeHandle(ref, () => {
		const dialog = dialogRef.current;
		if (dialog === null) {
			throw new Error("Dialog가 그려지기 전에 ref를 읽었다");
		}

		return dialog;
	}, []);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) {
			return;
		}

		if (open && !dialog.open) {
			opener.current = document.activeElement;
			dialog.showModal();
			document.documentElement.dataset.modalOpen = "";
		} else if (!open && dialog.open) {
			dialog.close();
		}
	}, [open]);

	useEffect(() => unlockScroll, []);

	const handleClose = () => {
		unlockScroll();

		const focusTarget = finalFocusRef?.current ?? opener.current;
		if (focusTarget instanceof HTMLElement) {
			focusTarget.focus();
		}

		onClose();
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
		onKeyDown?.(event);

		if (event.key !== "Tab" || event.defaultPrevented) {
			return;
		}

		const tabbables = getTabbables(event.currentTarget);
		const first = tabbables[0];
		const last = tabbables.at(-1);
		if (!first || !last) {
			return;
		}

		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	};

	// click은 눌린 곳과 뗀 곳의 공통 조상에서 발생해, click의 target만 보면 패널 안에서 시작한 드래그로도 닫힌다
	const handlePointerDown = (event: PointerEvent<HTMLDialogElement>) => {
		onPointerDown?.(event);
		isPointerDownOnBackdrop.current = event.target === event.currentTarget;
	};

	const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
		onClick?.(event);

		const isBackdropClick = event.target === event.currentTarget && isPointerDownOnBackdrop.current;
		isPointerDownOnBackdrop.current = false;

		if (isBackdropClick && !event.defaultPrevented) {
			event.currentTarget.close();
		}
	};

	return (
		<dialog
			ref={dialogRef}
			data-dialog=""
			aria-label={label}
			aria-labelledby={labelledBy ?? (label === undefined ? titleId : undefined)}
			onClose={handleClose}
			onPointerDown={handlePointerDown}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
			{...rest}
		>
			<div data-dialog-panel="" className={panelClassName}>
				<DialogTitleContext value={titleId}>{children}</DialogTitleContext>
			</div>
		</dialog>
	);
}
