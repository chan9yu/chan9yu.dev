import { createPath } from "react-router";

import { getApp, requireAppPath, requireAppTitle } from "../../../shared/lib/app-registry";
import type { AppParams, PortfolioApp } from "../../../shared/types/app";
import { HOME_LABEL, HOME_PATH } from "../constants/navigation";

export function toBackTarget(apps: readonly PortfolioApp[], app: PortfolioApp, params: AppParams, search: string) {
	if (app.parent === undefined) {
		return {
			to: HOME_PATH,
			label: HOME_LABEL
		};
	}

	const parent = getApp(apps, app.parent);

	return {
		to: createPath({ pathname: requireAppPath(parent), search }),
		label: requireAppTitle(parent, params)
	};
}

export function findSplitListApp(apps: readonly PortfolioApp[], app: PortfolioApp) {
	if (app.shouldSplitOnTablet) {
		if (app.parent === undefined) {
			throw new Error(`${app.id} 앱은 splitOnTablet인데 왼쪽에 둘 parent가 없다`);
		}

		return getApp(apps, app.parent);
	}

	const hasSplitChild = apps.some((candidate) => candidate.parent === app.id && candidate.shouldSplitOnTablet);

	return hasSplitChild ? app : null;
}
