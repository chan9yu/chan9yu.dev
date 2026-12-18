import { ViewTransition } from "react";
import { ScrollRestoration, useLocation, useNavigate } from "react-router";

import type { WindowAddressChange } from "../../../shared/lib/app-window";
import { AppWindowContext } from "../../../shared/lib/app-window";
import { PresentationContext } from "../../../shared/lib/presentation";
import type { ActiveApp, PortfolioApp } from "../../../shared/types/app";
import type { HomeLayout } from "../../../shared/types/layout";
import { HOME_PATH } from "../constants/navigation";
import { findSplitListApp } from "../utils/navigation";
import { MobileScreen } from "./mobile-screen";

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
	const pageKey = isHome ? "home" : pathname;
	const screenKey = listApp ? `split:${listApp.id}` : pageKey;

	function replaceAddress(change: WindowAddressChange) {
		// 라우터가 다음 입력보다 늦게 그려지면 연속해서 누른 탭이 이전 주소를 읽는다
		navigate({ pathname, search, ...change }, { replace: true, flushSync: true });
	}

	return (
		<AppWindowContext value={{ search, hash, replaceAddress }}>
			<PresentationContext value="screen">
				<ScrollRestoration />
				<ViewTransition key={screenKey} enter="screen-enter" exit="screen-exit" default="none">
					<MobileScreen
						apps={apps}
						active={active}
						home={home}
						formFactor={formFactor}
						isHome={isHome}
						listApp={listApp}
						search={search}
					/>
				</ViewTransition>
			</PresentationContext>
		</AppWindowContext>
	);
}
