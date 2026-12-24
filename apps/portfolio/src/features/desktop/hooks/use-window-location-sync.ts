import { useEffect, useEffectEvent, useRef } from "react";
import { createPath, useLocation, useNavigationType } from "react-router";

import type { ActiveApp } from "../../../shared/types/app";
import type { CreateWindowSeed, DesktopLocation } from "../types/window";
import { findWindowElement } from "../utils/desktop-elements";
import { toWindowHref } from "../utils/launcher-links";
import { isAddressless, readHistoryIndex, toWindowPath } from "../utils/window-address";
import type { Point } from "../utils/window-geometry";
import type { FocusResolver } from "./use-pending-focus";
import type { useWindowManager } from "./use-window-manager";

type WindowLocationSyncParams = {
	active: ActiveApp;
	windows: ReturnType<typeof useWindowManager>;
	isSearchOpen: boolean;
	isMotionAllowed: boolean;
	shouldPlayIntro: boolean;
	createWindowSeed: CreateWindowSeed;
	consumeLaunchPoint: () => Point | null;
	scheduleFocus: (resolve: FocusResolver) => void;
	restoreFocusAfterSearch: () => void;
};

export function useWindowLocationSync({
	active,
	windows,
	isSearchOpen,
	isMotionAllowed,
	shouldPlayIntro,
	createWindowSeed,
	consumeLaunchPoint,
	scheduleFocus,
	restoreFocusAfterSearch
}: WindowLocationSyncParams) {
	const location = useLocation();
	const navigationType = useNavigationType();
	const previousLocationRef = useRef<DesktopLocation>(null);

	const { visibleStack, frontWindow, dispatch } = windows;
	const currentPath = toWindowPath(location.pathname);
	const currentHref = createPath({ pathname: currentPath, search: location.search, hash: location.hash });

	const syncWithLocation = useEffectEvent(() => {
		const previous = previousLocationRef.current;
		const index = readHistoryIndex();
		previousLocationRef.current = { path: currentPath, index, isSearchOpen };

		if (previous !== null) {
			const isBackNavigation =
				navigationType === "POP" && previous.index !== null && index !== null && index < previous.index;
			if (isBackNavigation && previous.path !== currentPath) {
				const previousWindow = visibleStack.find((entry) => entry.path === previous.path);
				if (previousWindow !== undefined) {
					dispatch({ type: "close", key: previousWindow.key, isAnimated: isMotionAllowed });
				}
			}

			if (previous.isSearchOpen && !isSearchOpen) {
				restoreFocusAfterSearch();
			}
		}

		if (active.app.desktop.kind !== "window" || isAddressless(location.state)) {
			return;
		}

		const isFirstEntry = previous === null;
		const introPhase = shouldPlayIntro && isMotionAllowed ? "intro" : "open";
		const address = { path: currentPath, search: location.search, hash: location.hash };
		const launchPoint = consumeLaunchPoint();
		const isAlreadyFront = frontWindow?.key === currentPath;
		if (isAlreadyFront && toWindowHref(frontWindow) === currentHref) {
			return;
		}

		const seed = createWindowSeed(active, address, launchPoint);
		dispatch({ type: "open", seed, phase: isFirstEntry ? introPhase : "opening" });
		if (!isFirstEntry && !isAlreadyFront) {
			scheduleFocus(() => findWindowElement(seed.key));
		}
	});

	useEffect(() => {
		syncWithLocation();
	}, [location.key]);
}
