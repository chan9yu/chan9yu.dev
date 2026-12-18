import { useRef } from "react";
import { useLocation, useNavigate } from "react-router";

import { EMPTY_HINT_ID } from "../constants/desktop-shell";
import type { WindowEntry } from "../types/window";
import { findWindowElement } from "../utils/desktop-elements";
import type { FocusResolver } from "./use-pending-focus";

type DesktopSearchParams = {
	frontWindow: WindowEntry | undefined;
	scheduleFocus: (resolve: FocusResolver) => void;
	navigateToFrontWindow: (next: WindowEntry | undefined) => void;
};

export function useDesktopSearch({ frontWindow, scheduleFocus, navigateToFrontWindow }: DesktopSearchParams) {
	const location = useLocation();
	const navigate = useNavigate();
	const searchOpenerRef = useRef<HTMLElement>(null);

	const openSearch = (opener: HTMLElement | null) => {
		searchOpenerRef.current = opener;
		navigate("/search");
	};

	const closeSearch = () => {
		if (location.key !== "default") {
			navigate(-1);
			return;
		}

		navigateToFrontWindow(frontWindow);
	};

	const restoreFocusAfterSearch = () => {
		const opener = searchOpenerRef.current;
		const frontKey = frontWindow?.key;
		searchOpenerRef.current = null;

		scheduleFocus(() => {
			if (opener !== null && opener.isConnected) {
				return opener;
			}

			return frontKey === undefined ? document.getElementById(EMPTY_HINT_ID) : findWindowElement(frontKey);
		});
	};

	return {
		openSearch,
		closeSearch,
		restoreFocusAfterSearch
	};
}
