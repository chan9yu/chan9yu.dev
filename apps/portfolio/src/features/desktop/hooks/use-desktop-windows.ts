import { useEffect, useState } from "react";

import { useMotionAllowed } from "../../../shared/hooks/use-motion-allowed";
import type { ActiveApp, PortfolioApp } from "../../../shared/types/app";
import { INTRO_STORAGE_KEY } from "../constants/desktop-shell";
import type { CreateWindowSeed, WindowEntry } from "../types/window";
import { LauncherLinks } from "../utils/launcher-links";
import { createWindowRect, getVisibleRect, getWorkArea } from "../utils/window-geometry";
import { useDesktopSearch } from "./use-desktop-search";
import { useDesktopShortcuts } from "./use-desktop-shortcuts";
import { useDockPinned } from "./use-dock-pinned";
import { useLaunchPoint } from "./use-launch-point";
import { usePendingFocus } from "./use-pending-focus";
import { useViewport } from "./use-viewport";
import { useWindowCommands } from "./use-window-commands";
import { useWindowLocationSync } from "./use-window-location-sync";
import { useWindowManager } from "./use-window-manager";

export function useDesktopWindows(apps: readonly PortfolioApp[], active: ActiveApp) {
	const viewport = useViewport();
	const isMotionAllowed = useMotionAllowed();

	const { isPinned, togglePinned } = useDockPinned();
	const windows = useWindowManager();
	const [shouldPlayIntro] = useState(() => sessionStorage.getItem(INTRO_STORAGE_KEY) === null);

	const { scheduleFocus, focusPending } = usePendingFocus();
	const { consumeLaunchPoint, handleClickCapture, handleKeyDownCapture } = useLaunchPoint();

	const { stack, visibleStack, frontWindow, dispatch } = windows;
	const workArea = getWorkArea(viewport, isPinned);
	const isSearchOpen = active.app.desktop.kind === "palette";

	const links = new LauncherLinks(apps, stack);
	const activeMenuPath = frontWindow === undefined ? null : links.getOwner(frontWindow.app).path;

	const getWindowRect = (entry: WindowEntry) => {
		return getVisibleRect(entry.rect, entry.isMaximized, workArea, viewport);
	};

	const createWindowSeed: CreateWindowSeed = (target, address, launchPoint) => {
		const { app } = target;
		if (app.desktop.kind !== "window") {
			throw new Error(`앱 ${app.id}는 데스크톱 창으로 열 수 없다`);
		}

		const takenRects = visibleStack.map((entry) => entry.rect);

		return {
			...target,
			...address,
			key: address.path ?? app.id,
			rect: createWindowRect(app.desktop, workArea, viewport, takenRects),
			launchPoint
		};
	};

	const { navigateToFrontWindow, openWindow, focusWindow, closeWindow, minimizeWindow, replaceAddress } =
		useWindowCommands({
			apps,
			windows,
			isMotionAllowed,
			toDockKey: links.toDockKey,
			createWindowSeed,
			consumeLaunchPoint,
			scheduleFocus
		});

	const { openSearch, closeSearch, restoreFocusAfterSearch } = useDesktopSearch({
		frontWindow,
		scheduleFocus,
		navigateToFrontWindow
	});

	useWindowLocationSync({
		active,
		windows,
		isSearchOpen,
		isMotionAllowed,
		shouldPlayIntro,
		createWindowSeed,
		consumeLaunchPoint,
		scheduleFocus,
		restoreFocusAfterSearch
	});

	useEffect(() => {
		sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
	}, []);

	// useWindowLocationSync의 effect가 정한 초점을 같은 커밋에서 옮기려면 이 effect가 그 훅 호출보다 뒤에 있어야 한다
	useEffect(() => {
		focusPending();
	});

	useDesktopShortcuts({
		isSearchOpen,
		frontKey: frontWindow?.key,
		onOpenSearch: openSearch,
		onCloseSearch: closeSearch,
		onCloseWindow: closeWindow
	});

	return {
		stack,
		frontKey: frontWindow?.key,
		viewport,
		isMotionAllowed,
		shouldPlayIntro,
		isPinned,
		togglePinned,
		activeMenuPath,
		openDockKeys: links.openDockKeys,
		toLaunchHref: links.toLaunchHref,
		toDockHref: links.toDockHref,
		toWindowParent: links.toWindowParent,
		getWindowRect,
		dispatch,
		openWindow,
		focusWindow,
		closeWindow,
		minimizeWindow,
		replaceAddress,
		openSearch,
		closeSearch,
		handleClickCapture,
		handleKeyDownCapture
	};
}
