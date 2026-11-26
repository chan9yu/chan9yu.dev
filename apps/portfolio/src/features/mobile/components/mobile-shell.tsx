import { ViewTransition } from "react";
import { createPath, ScrollRestoration, useLocation, useNavigate } from "react-router";

import { getApp, requireAppPath, requireAppTitle } from "../../../shared/lib/app-registry";
import type { WindowAddressChange } from "../../../shared/lib/app-window";
import { AppWindowContext } from "../../../shared/lib/app-window";
import { PresentationContext } from "../../../shared/lib/presentation";
import type { ActiveApp, AppParams, PortfolioApp } from "../../../shared/types/app";
import type { HomeLayout } from "../../../shared/types/layout";
import { AppScreen } from "./app-screen";
import { HomeScreen } from "./home-screen";
import { SplitScreen } from "./split-screen";

const HOME_PATH = "/";
const HOME_LABEL = "홈";

type MobileShellProps = {
	apps: readonly PortfolioApp[];
	active: ActiveApp;
	home: HomeLayout;
	formFactor: "tablet" | "mobile";
};

export function MobileShell({ apps, active, home, formFactor }: MobileShellProps) {
	const { pathname, search, hash } = useLocation();
	const navigate = useNavigate();
	const isHome = active.app.path === HOME_PATH;
	const listApp = !isHome && formFactor === "tablet" ? findSplitListApp(apps, active.app) : null;
	const screenKey = isHome ? "home" : listApp ? `split:${listApp.id}` : pathname;

	function replaceAddress(change: WindowAddressChange) {
		// 라우터가 다음 입력보다 늦게 그려지면 연속해서 누른 탭이 이전 주소를 읽는다
		navigate({ pathname, search, ...change }, { replace: true, flushSync: true });
	}

	function renderScreen() {
		const searchPath = requireAppPath(getApp(apps, "search"));
		if (isHome) {
			return <HomeScreen layout={home} formFactor={formFactor} searchPath={searchPath} />;
		}

		const back = toBackTarget(apps, listApp ?? active.app, active.params, search);
		if (listApp) {
			const list = {
				app: listApp,
				title: requireAppTitle(listApp, active.params),
				back
			};
			const detail = listApp === active.app ? null : active;

			return <SplitScreen list={list} detail={detail} params={active.params} searchPath={searchPath} />;
		}

		return <AppScreen active={active} back={back} searchPath={searchPath} />;
	}

	return (
		<AppWindowContext value={{ search, hash, replaceAddress }}>
			<PresentationContext value="screen">
				<ScrollRestoration />
				<ViewTransition key={screenKey} enter="screen-enter" exit="screen-exit" default="none">
					{renderScreen()}
				</ViewTransition>
			</PresentationContext>
		</AppWindowContext>
	);
}

function toBackTarget(apps: readonly PortfolioApp[], app: PortfolioApp, params: AppParams, search: string) {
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

function findSplitListApp(apps: readonly PortfolioApp[], app: PortfolioApp) {
	if (app.splitOnTablet) {
		if (app.parent === undefined) {
			throw new Error(`${app.id} 앱은 splitOnTablet인데 왼쪽에 둘 parent가 없다`);
		}

		return getApp(apps, app.parent);
	}

	const hostsSplit = apps.some((candidate) => candidate.parent === app.id && candidate.splitOnTablet);

	return hostsSplit ? app : null;
}
