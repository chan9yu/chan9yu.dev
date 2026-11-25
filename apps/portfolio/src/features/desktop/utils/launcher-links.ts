import { createPath } from "react-router";

import { getApp, requireAppPath, requireAppTitle } from "../../../shared/lib/app-registry";
import type { PortfolioApp } from "../../../shared/types/app";
import type { WindowEntry } from "../hooks/use-window-manager";
import { isWindowVisible } from "../hooks/use-window-manager";

export function toWindowHref({ path, search, hash }: WindowEntry) {
	return path === null ? null : createPath({ pathname: path, search, hash });
}

export function getLauncherLinks(apps: readonly PortfolioApp[], stack: readonly WindowEntry[]) {
	function getOwner(app: PortfolioApp) {
		return app.parent === undefined ? app : getApp(apps, app.parent);
	}

	function toDockKey(app: PortfolioApp) {
		return app.path === null ? app.id : getOwner(app).path;
	}

	const openDockKeys = new Set<string>();
	const visibleDockKeys = new Set<string>();
	const openPaths = new Map<string, string>();
	const restorePaths = new Map<string, string>();

	for (const entry of stack) {
		if (entry.phase === "closing") {
			continue;
		}

		const href = toWindowHref(entry);
		if (entry.path !== null && href !== null) {
			openPaths.set(entry.path, href);
		}

		const dockKey = toDockKey(entry.app);
		if (dockKey === null) {
			continue;
		}

		openDockKeys.add(dockKey);
		if (isWindowVisible(entry)) {
			visibleDockKeys.add(dockKey);
		} else if (entry.phase === "minimized" && href !== null) {
			restorePaths.set(dockKey, href);
		}
	}

	function toLaunchHref(to: string) {
		return openPaths.get(to) ?? to;
	}

	function toDockHref(to: string) {
		if (visibleDockKeys.has(to)) {
			return toLaunchHref(to);
		}
		return restorePaths.get(to) ?? toLaunchHref(to);
	}

	function toWindowParent(app: PortfolioApp) {
		if (app.parent === undefined) {
			return null;
		}

		const owner = getApp(apps, app.parent);
		return {
			title: requireAppTitle(owner),
			href: toLaunchHref(requireAppPath(owner))
		};
	}

	return { getOwner, toDockKey, openDockKeys, toLaunchHref, toDockHref, toWindowParent };
}
