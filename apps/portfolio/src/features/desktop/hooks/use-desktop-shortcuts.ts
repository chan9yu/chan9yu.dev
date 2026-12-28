import { useEffect, useEffectEvent } from "react";

type DesktopShortcuts = {
	isSearchOpen: boolean;
	frontKey: string | undefined;
	onOpenSearch: (opener: HTMLElement | null) => void;
	onCloseSearch: () => void;
	onCloseWindow: (key: string) => void;
};

function findFocusedElement() {
	const focused = document.activeElement;
	return focused instanceof HTMLElement && focused !== document.body ? focused : null;
}

export function useDesktopShortcuts({
	isSearchOpen,
	frontKey,
	onOpenSearch,
	onCloseSearch,
	onCloseWindow
}: DesktopShortcuts) {
	const handleDocumentKeyDown = useEffectEvent((event: KeyboardEvent) => {
		if (event.isComposing || document.querySelector("[data-dialog][open]")) {
			return;
		}

		const isSearchShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
		if (isSearchShortcut) {
			event.preventDefault();

			if (isSearchOpen) {
				onCloseSearch();
			} else {
				onOpenSearch(findFocusedElement());
			}

			return;
		}

		const canCloseWindow = event.key === "Escape" && !event.defaultPrevented && !isSearchOpen;
		if (!canCloseWindow || frontKey === undefined) {
			return;
		}

		const focused = document.activeElement;
		const focusedWindowKey = focused?.closest("[data-window-key]")?.getAttribute("data-window-key");
		if (focused === document.body || focusedWindowKey === frontKey) {
			onCloseWindow(frontKey);
		}
	});

	useEffect(() => {
		const listener = (event: KeyboardEvent) => handleDocumentKeyDown(event);
		document.addEventListener("keydown", listener);

		return () => {
			document.removeEventListener("keydown", listener);
		};
	}, []);
}
