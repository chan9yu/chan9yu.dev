import type { Location } from "react-router";
import { createPath } from "react-router";

import { getApp, requireAppPath, requireAppTitle } from "../../../shared/lib/app-registry";
import type { AppParams, PortfolioApp } from "../../../shared/types/app";
import { HOME_LABEL, HOME_PATH } from "../constants/navigation";

// 주소를 직접 열면 라우터가 같은 default 키를 써서 이전 방문의 스크롤 위치가 절 이동을 덮어쓴다
export function getScrollKey(location: Location) {
	if (location.key !== "default") {
		return location.key;
	}
	return location.hash ? String(performance.timeOrigin) : location.pathname + location.search;
}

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
