import { createPath, useLocation, useNavigate } from "react-router";

import { getApp, requireAppTitle } from "../../../shared/lib/app-registry";
import type { WindowAddressChange } from "../../../shared/lib/app-window";
import type { AppId, PortfolioApp } from "../../../shared/types/app";
import { ADDRESSLESS_STATE, EMPTY_HINT_ID, NO_ADDRESS, WINDOW_ADDRESS_UPDATE } from "../constants/desktop-shell";
import type { CreateWindowSeed, WindowEntry } from "../types/window";
import { findLauncherControl, findWindowElement, getDockTarget } from "../utils/desktop-elements";
import { toWindowHref } from "../utils/launcher-links";
import { toWindowPath } from "../utils/window-address";
import type { Point } from "../utils/window-geometry";
import { isWindowVisible, requireWindow } from "../utils/window-stack";
import type { FocusResolver } from "./use-pending-focus";
import type { useWindowManager } from "./use-window-manager";

type WindowCommandsParams = {
	apps: readonly PortfolioApp[];
	windows: ReturnType<typeof useWindowManager>;
	isMotionAllowed: boolean;
	toDockKey: (app: PortfolioApp) => string | null;
	createWindowSeed: CreateWindowSeed;
	consumeLaunchPoint: () => Point | null;
	scheduleFocus: (resolve: FocusResolver) => void;
};

export function useWindowCommands({
	apps,
	windows,
	isMotionAllowed,
	toDockKey,
	createWindowSeed,
	consumeLaunchPoint,
	scheduleFocus
}: WindowCommandsParams) {
	const location = useLocation();
	const navigate = useNavigate();

	const { stack, visibleStack, frontWindow, dispatch } = windows;
	const currentPath = toWindowPath(location.pathname);
	const currentHref = createPath({ pathname: currentPath, search: location.search, hash: location.hash });

	// 주소를 그 자리에서 그리고 초점 effect도 그때 돈다. 초점 대상은 이 함수를 부르기 전에 scheduleFocus로 정해 둔다
	const navigateToFrontWindow = (next: WindowEntry | undefined) => {
		const href = next === undefined ? null : toWindowHref(next);
		if (href === null) {
			navigate("/", { ...WINDOW_ADDRESS_UPDATE, state: ADDRESSLESS_STATE });
			return;
		}

		if (href !== currentHref) {
			navigate(href, WINDOW_ADDRESS_UPDATE);
		}
	};

	const openWindow = (appId: AppId) => {
		const launchPoint = consumeLaunchPoint();
		if (frontWindow?.key === appId) {
			findWindowElement(appId)?.focus({ preventScroll: true });
			return;
		}

		const app = getApp(apps, appId);
		const title = requireAppTitle(app);
		const seed = createWindowSeed({ app, params: {}, title }, NO_ADDRESS, launchPoint);
		dispatch({ type: "open", seed, phase: "opening" });
		scheduleFocus(() => findWindowElement(seed.key));
	};

	const focusWindow = (key: string) => {
		const entry = stack.find((candidate) => candidate.key === key);
		const canFocus = entry !== undefined && isWindowVisible(entry) && frontWindow?.key !== key;
		if (!canFocus) {
			return;
		}

		dispatch({ type: "focus", key });
		const href = toWindowHref(entry);
		if (href !== null && href !== currentHref) {
			navigate(href, WINDOW_ADDRESS_UPDATE);
		}
	};

	const closeWindow = (key: string) => {
		const next = visibleStack.findLast((entry) => entry.key !== key);
		const minimized = stack.findLast((entry) => entry.phase === "minimizing" || entry.phase === "minimized");

		dispatch({ type: "close", key, isAnimated: isMotionAllowed });
		if (next !== undefined) {
			scheduleFocus(() => findWindowElement(next.key));
		} else if (minimized !== undefined) {
			scheduleFocus(() => findLauncherControl(toDockKey(minimized.app), minimized.path));
		} else {
			scheduleFocus(() => document.getElementById(EMPTY_HINT_ID));
		}
		if (frontWindow?.key === key) {
			navigateToFrontWindow(next);
		}
	};

	const minimizeWindow = (key: string) => {
		const entry = requireWindow(stack, key);
		const dockKey = toDockKey(entry.app);
		const dock = getDockTarget(dockKey);
		const next = visibleStack.findLast((candidate) => candidate.key !== key);

		dispatch({ type: "minimize", key, dockPoint: dock.point, isAnimated: isMotionAllowed });
		if (dock.control !== null) {
			scheduleFocus(() => dock.control);
		} else if (next !== undefined) {
			scheduleFocus(() => findWindowElement(next.key));
		} else {
			scheduleFocus(() => findLauncherControl(dockKey, entry.path));
		}
		if (frontWindow?.key === key) {
			navigateToFrontWindow(next);
		}
	};

	const replaceAddress = (key: string, change: WindowAddressChange) => {
		const entry = stack.find((candidate) => candidate.key === key);
		if (entry === undefined || entry.path === null) {
			throw new Error(`창 ${key}은 주소가 없어 주소를 바꿀 수 없다`);
		}

		const search = change.search ?? entry.search;
		const hash = change.hash ?? entry.hash;
		dispatch({ type: "replaceAddress", key, search, hash });
		navigate({ pathname: entry.path, search, hash }, WINDOW_ADDRESS_UPDATE);
	};

	return {
		navigateToFrontWindow,
		openWindow,
		focusWindow,
		closeWindow,
		minimizeWindow,
		replaceAddress
	};
}
