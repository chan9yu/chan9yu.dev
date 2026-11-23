import type { AppId, AppParams, PortfolioApp } from "../types/app";

export function getApp(apps: readonly PortfolioApp[], id: AppId) {
	const app = apps.find((candidate) => candidate.id === id);
	if (app === undefined) {
		throw new Error(`앱 목록에 ${id} 앱이 없다`);
	}

	return app;
}

export function requireAppPath({ id, path }: PortfolioApp) {
	if (path === null) {
		throw new Error(`${id} 앱에 연결할 주소가 없다`);
	}

	return path;
}

export function requireAppTitle(app: PortfolioApp, params: AppParams = {}) {
	const title = app.getTitle(params);
	if (title === null) {
		throw new Error(`${app.id} 앱이 지금 주소 값으로 제목을 정하지 못했다`);
	}

	return title;
}
