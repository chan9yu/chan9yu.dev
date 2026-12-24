import { createPath } from "react-router";

import { getApp, requireAppPath, requireAppTitle } from "../../../shared/lib/app-registry";
import type { PortfolioApp } from "../../../shared/types/app";
import type { WindowEntry } from "../types/window";
import { isWindowVisible } from "./window-stack";

export function toWindowHref({ path, search, hash }: WindowEntry) {
	return path === null ? null : createPath({ pathname: path, search, hash });
}

export class LauncherLinks {
	public readonly openDockKeys = new Set<string>();
	private readonly apps: readonly PortfolioApp[];
	private readonly visibleDockKeys = new Set<string>();
	private readonly openPaths = new Map<string, string>();
	private readonly restorePaths = new Map<string, string>();

	public constructor(apps: readonly PortfolioApp[], stack: readonly WindowEntry[]) {
		this.apps = apps;

		for (const entry of stack) {
			if (entry.phase === "closing") {
				continue;
			}

			const href = toWindowHref(entry);
			if (entry.path !== null && href !== null) {
				this.openPaths.set(entry.path, href);
			}

			const dockKey = this.toDockKey(entry.app);
			if (dockKey === null) {
				continue;
			}

			this.openDockKeys.add(dockKey);
			if (isWindowVisible(entry)) {
				this.visibleDockKeys.add(dockKey);
			} else if (entry.phase === "minimized" && href !== null) {
				this.restorePaths.set(dockKey, href);
			}
		}
	}

	// 훅과 컴포넌트가 아래 함수들을 this 없이 부른다. 메서드로 바꾸면 this가 undefined가 된다.
	public readonly getOwner = (app: PortfolioApp) => {
		return app.parent === undefined ? app : getApp(this.apps, app.parent);
	};

	public readonly toDockKey = (app: PortfolioApp) => {
		return app.path === null ? app.id : this.getOwner(app).path;
	};

	public readonly toLaunchHref = (to: string) => {
		return this.openPaths.get(to) ?? to;
	};

	public readonly toDockHref = (to: string) => {
		if (this.visibleDockKeys.has(to)) {
			return this.toLaunchHref(to);
		}

		return this.restorePaths.get(to) ?? this.toLaunchHref(to);
	};

	public readonly toWindowParent = (app: PortfolioApp) => {
		if (app.parent === undefined) {
			return null;
		}

		const owner = getApp(this.apps, app.parent);

		return {
			title: requireAppTitle(owner),
			href: this.toLaunchHref(requireAppPath(owner))
		};
	};
}
