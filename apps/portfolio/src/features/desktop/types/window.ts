import type { ActiveApp } from "../../../shared/types/app";
import type { WindowTarget } from "../../../shared/types/layout";
import type { Point, Rect } from "../utils/window-geometry";

export type OpenWindowHandler = (appId: WindowTarget["appId"]) => void;

export type WindowParent = {
	title: string;
	href: string;
};

export type WindowAddress = Pick<WindowEntry, "path" | "search" | "hash">;

export type DesktopLocation = {
	path: string;
	index: number | null;
	isSearchOpen: boolean;
};

export type WindowPhase = "intro" | "opening" | "open" | "closing" | "minimizing" | "minimized" | "restoring";

export type WindowEntry = ActiveApp & {
	key: string;
	path: string | null;
	search: string;
	hash: string;
	rect: Rect;
	isMaximized: boolean;
	phase: WindowPhase;
	launchPoint: Point | null;
	dockPoint: Point | null;
};

export type WindowSeed = Omit<WindowEntry, "isMaximized" | "phase" | "dockPoint">;

export type CreateWindowSeed = (target: ActiveApp, address: WindowAddress, launchPoint: Point | null) => WindowSeed;

export type WindowAction =
	| { type: "open"; seed: WindowSeed; phase: "intro" | "opening" | "open" }
	| { type: "focus"; key: string }
	| { type: "close"; key: string; isAnimated: boolean }
	| { type: "remove"; key: string }
	| { type: "minimize"; key: string; dockPoint: Point; isAnimated: boolean }
	| { type: "settle"; key: string }
	| { type: "toggleMaximize"; key: string }
	| { type: "move"; key: string; point: Point }
	| { type: "replaceAddress"; key: string; search: string; hash: string };
