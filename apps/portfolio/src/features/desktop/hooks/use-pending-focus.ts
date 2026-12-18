import { useRef } from "react";

export type FocusResolver = () => HTMLElement | null;

export function usePendingFocus() {
	const pendingFocusRef = useRef<FocusResolver>(null);

	const scheduleFocus = (resolve: FocusResolver) => {
		pendingFocusRef.current = resolve;
	};

	const focusPending = () => {
		const target = pendingFocusRef.current?.();
		if (target === undefined || target === null) {
			return;
		}

		pendingFocusRef.current = null;
		if (!target.contains(document.activeElement)) {
			target.focus({ preventScroll: true });
		}
	};

	return {
		scheduleFocus,
		focusPending
	};
}
