import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent } from "react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { createPath, useLocation, useNavigate, useNavigationType } from "react-router";

import { getApp, requireAppTitle } from "../../../shared/lib/app-registry";
import type { WindowAddressChange } from "../../../shared/lib/app-window";
import type { ActiveApp, AppId, PortfolioApp } from "../../../shared/types/app";
import type { DesktopLayout } from "../../../shared/types/layout";
import { useDesktopShortcuts } from "../hooks/use-desktop-shortcuts";
import { useDockPinned } from "../hooks/use-dock-pinned";
import { useMotionAllowed } from "../hooks/use-motion-allowed";
import { useViewport } from "../hooks/use-viewport";
import type { WindowEntry, WindowSeed } from "../hooks/use-window-manager";
import { isWindowVisible, useWindowManager } from "../hooks/use-window-manager";
import { getLauncherLinks, toWindowHref } from "../utils/launcher-links";
import type { Point } from "../utils/window-geometry";
import { createWindowRect, getWorkArea, keepReachable } from "../utils/window-geometry";
import { DesktopFiles } from "./desktop-files";
import { DesktopWindow } from "./desktop-window";
import { Dock } from "./dock";
import { EmptyDesktopHint } from "./empty-desktop-hint";
import { MenuBar } from "./menu-bar";
import { SearchOverlay } from "./search-overlay";
import { Wallpaper } from "./wallpaper";

const INTRO_STORAGE_KEY = "portfolio-intro-played";
const ADDRESSLESS_STATE = { desktop: "addressless" } as const;
const NO_ADDRESS = { path: null, search: "", hash: "" } as const;
// 창 목록은 바로 바뀌는데 라우터는 주소를 transition으로 늦게 그린다. 그 사이에 들어온 입력이 옛 주소를 보고 창을 되살리지 않게 셸이 바꾸는 주소는 바로 그린다
const WINDOW_ADDRESS_UPDATE = { replace: true, flushSync: true } as const;

type WindowAddress = Pick<WindowEntry, "path" | "search" | "hash">;

interface DesktopLocation {
	path: string;
	index: number | null;
	isSearchOpen: boolean;
}

function isAddressless(state: unknown) {
	return typeof state === "object" && state !== null && "desktop" in state && state.desktop === "addressless";
}

function toWindowPath(pathname: string) {
	return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

// react-router는 history.state.idx에 기록 순서를 적는다. 뒤로 가기와 앞으로 가기를 가르는 공개 API가 없어 이 값을 비교한다
function readHistoryIndex() {
	const state: unknown = window.history.state;
	if (typeof state === "object" && state !== null && "idx" in state && typeof state.idx === "number") {
		return state.idx;
	}

	return null;
}

function getControlCenter(target: EventTarget) {
	const control = target instanceof Element ? target.closest("a, button") : null;
	if (control === null) {
		return null;
	}

	const box = control.getBoundingClientRect();
	return {
		x: box.left + box.width / 2,
		y: box.top + box.height / 2
	};
}

const EMPTY_HINT_ID = "empty-desktop-hint";

function findDockIcon(dockKey: string | null) {
	return dockKey === null ? null : document.querySelector(`[data-dock-icon="${CSS.escape(dockKey)}"]`);
}

function findWindowElement(key: string) {
	return document.querySelector<HTMLElement>(`[data-window-key="${CSS.escape(key)}"]`);
}

type DesktopShellProps = {
	apps: readonly PortfolioApp[];
	active: ActiveApp;
	layout: DesktopLayout;
};

export function DesktopShell({ apps, active, layout }: DesktopShellProps) {
	const location = useLocation();
	const navigationType = useNavigationType();
	const navigate = useNavigate();
	const viewport = useViewport();
	const isMotionAllowed = useMotionAllowed();
	const { isPinned, togglePinned } = useDockPinned();
	const { stack, visibleStack, frontWindow, dispatch } = useWindowManager();
	const [playsIntro] = useState(() => sessionStorage.getItem(INTRO_STORAGE_KEY) === null);
	const launchPointRef = useRef<Point>(null);
	const previousLocationRef = useRef<DesktopLocation>(null);
	const searchOpenerRef = useRef<HTMLElement>(null);
	const pendingFocusRef = useRef<() => HTMLElement | null>(null);

	const workArea = getWorkArea(viewport, isPinned);
	const currentPath = toWindowPath(location.pathname);
	const currentHref = createPath({ pathname: currentPath, search: location.search, hash: location.hash });
	const isSearchOpen = active.app.desktop.kind === "palette";

	const { getOwner, toDockKey, openDockKeys, toLaunchHref, toDockHref, toWindowParent } = getLauncherLinks(apps, stack);
	const activeMenuPath = frontWindow === undefined ? null : getOwner(frontWindow.app).path;

	function getVisibleWindowRect(entry: WindowEntry) {
		if (entry.isMaximized) {
			return workArea;
		}

		const width = Math.min(entry.rect.width, workArea.width);
		const height = Math.min(entry.rect.height, workArea.height);

		return keepReachable({ ...entry.rect, width, height }, viewport);
	}

	function createWindowSeed(target: ActiveApp, address: WindowAddress, launchPoint: Point | null): WindowSeed {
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
	}

	function consumeLaunchPoint() {
		const point = launchPointRef.current;
		launchPointRef.current = null;

		return point;
	}

	function scheduleFocus(resolve: () => HTMLElement | null) {
		pendingFocusRef.current = resolve;
	}

	function findLauncherControl(entry: WindowEntry) {
		const dockIcon = findDockIcon(toDockKey(entry.app));
		const fileIcon =
			entry.path === null ? null : document.querySelector(`[data-file-icon="${CSS.escape(entry.path)}"]`);

		return (dockIcon ?? fileIcon)?.closest<HTMLElement>("a, button") ?? null;
	}

	// 주소를 그 자리에서 그리고 초점 effect도 그때 돈다. 초점 대상은 이 함수를 부르기 전에 focusLater로 정해 둔다
	function navigateToFrontWindow(next: WindowEntry | undefined) {
		const href = next === undefined ? null : toWindowHref(next);
		if (href === null) {
			navigate("/", { ...WINDOW_ADDRESS_UPDATE, state: ADDRESSLESS_STATE });
			return;
		}

		if (href !== currentHref) {
			navigate(href, WINDOW_ADDRESS_UPDATE);
		}
	}

	function restoreFocusAfterSearch() {
		const opener = searchOpenerRef.current;
		const frontKey = frontWindow?.key;
		searchOpenerRef.current = null;

		scheduleFocus(() => {
			if (opener !== null && opener.isConnected) {
				return opener;
			}

			return frontKey === undefined ? document.getElementById(EMPTY_HINT_ID) : findWindowElement(frontKey);
		});
	}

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
		const introPhase = playsIntro && isMotionAllowed ? "intro" : "open";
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

	useEffect(() => {
		sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
	}, []);

	useEffect(() => {
		const target = pendingFocusRef.current?.();
		if (target === undefined || target === null) {
			return;
		}

		pendingFocusRef.current = null;
		if (!target.contains(document.activeElement)) {
			target.focus({ preventScroll: true });
		}
	});

	function handleOpenWindow(appId: AppId) {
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
	}

	function handleFocusWindow(key: string) {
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
	}

	function handleCloseWindow(key: string) {
		const next = visibleStack.findLast((entry) => entry.key !== key);
		const minimized = stack.findLast((entry) => entry.phase === "minimizing" || entry.phase === "minimized");

		dispatch({ type: "close", key, isAnimated: isMotionAllowed });
		if (next !== undefined) {
			scheduleFocus(() => findWindowElement(next.key));
		} else if (minimized !== undefined) {
			scheduleFocus(() => findLauncherControl(minimized));
		} else {
			scheduleFocus(() => document.getElementById(EMPTY_HINT_ID));
		}
		if (frontWindow?.key === key) {
			navigateToFrontWindow(next);
		}
	}

	function handleMinimizeWindow(key: string) {
		const entry = stack.find((candidate) => candidate.key === key);
		if (entry === undefined) {
			throw new Error(`창 ${key}이 열린 창 목록에 없다`);
		}

		const dockIcon = findDockIcon(toDockKey(entry.app));
		const dockTarget = dockIcon ?? document.querySelector("[data-dock-panel]");
		if (dockTarget === null) {
			throw new Error("최소화할 창이 줄어들 독을 찾지 못했다");
		}

		const box = dockTarget.getBoundingClientRect();
		const dockPoint = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
		const next = visibleStack.findLast((candidate) => candidate.key !== key);

		dispatch({ type: "minimize", key, dockPoint, isAnimated: isMotionAllowed });
		const dockControl = dockIcon?.closest<HTMLElement>("a, button") ?? null;
		if (dockControl !== null) {
			scheduleFocus(() => dockControl);
		} else if (next !== undefined) {
			scheduleFocus(() => findWindowElement(next.key));
		} else {
			scheduleFocus(() => findLauncherControl(entry));
		}
		if (frontWindow?.key === key) {
			navigateToFrontWindow(next);
		}
	}

	function handleReplaceAddress(key: string, change: WindowAddressChange) {
		const entry = stack.find((candidate) => candidate.key === key);
		if (entry === undefined || entry.path === null) {
			throw new Error(`창 ${key}은 주소가 없어 주소를 바꿀 수 없다`);
		}

		const search = change.search ?? entry.search;
		const hash = change.hash ?? entry.hash;
		dispatch({ type: "replaceAddress", key, search, hash });
		navigate({ pathname: entry.path, search, hash }, WINDOW_ADDRESS_UPDATE);
	}

	function handleOpenSearch(opener: HTMLElement | null) {
		searchOpenerRef.current = opener;
		navigate("/search");
	}

	function handleCloseSearch() {
		if (location.key !== "default") {
			navigate(-1);
			return;
		}

		navigateToFrontWindow(frontWindow);
	}

	useDesktopShortcuts({
		isSearchOpen,
		frontKey: frontWindow?.key,
		onOpenSearch: handleOpenSearch,
		onCloseSearch: handleCloseSearch,
		onCloseWindow: handleCloseWindow
	});

	function handleClickCapture(event: MouseEvent) {
		launchPointRef.current = event.detail > 0 ? { x: event.clientX, y: event.clientY } : getControlCenter(event.target);
	}

	function handleKeyDownCapture(event: ReactKeyboardEvent) {
		if (event.key !== "Tab") {
			launchPointRef.current = null;
		}
	}

	return (
		<div
			className="fixed inset-0 overflow-hidden"
			onClickCapture={handleClickCapture}
			onKeyDownCapture={handleKeyDownCapture}
		>
			<Wallpaper playsIntro={playsIntro} />
			<MenuBar
				items={layout.menuBar}
				currentPath={activeMenuPath}
				toRouteHref={toLaunchHref}
				onOpenSearch={handleOpenSearch}
				onOpenWindow={handleOpenWindow}
			/>
			<main className="pointer-events-none fixed inset-0 z-10">
				<DesktopFiles files={layout.files} toRouteHref={toLaunchHref} onOpenWindow={handleOpenWindow} />
				{stack.length === 0 && <EmptyDesktopHint id={EMPTY_HINT_ID} />}
				{stack.map((entry, stackIndex) => (
					<DesktopWindow
						key={entry.key}
						entry={entry}
						rect={getVisibleWindowRect(entry)}
						stackIndex={stackIndex + 1}
						isFront={frontWindow?.key === entry.key}
						parent={toWindowParent(entry.app)}
						viewport={viewport}
						isMotionAllowed={isMotionAllowed}
						onFocus={handleFocusWindow}
						onClose={handleCloseWindow}
						onReplaceAddress={handleReplaceAddress}
						onMinimize={handleMinimizeWindow}
						dispatch={dispatch}
					/>
				))}
			</main>
			<Dock
				groups={layout.dockGroups}
				openKeys={openDockKeys}
				toRouteHref={toDockHref}
				isPinned={isPinned}
				onTogglePinned={togglePinned}
				onOpenWindow={handleOpenWindow}
			/>
			{active.app.desktop.kind === "palette" && (
				<SearchOverlay
					title={active.title}
					placement={active.app.desktop}
					Content={active.app.Content}
					params={active.params}
					onClose={handleCloseSearch}
				/>
			)}
		</div>
	);
}
