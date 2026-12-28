import { useState, ViewTransition } from "react";
import { ScrollRestoration, useLocation, useNavigate, useNavigationType } from "react-router";

import type { WindowAddressChange } from "../../../shared/lib/app-window";
import { AppWindowContext } from "../../../shared/lib/app-window";
import { PresentationContext } from "../../../shared/lib/presentation";
import type { ActiveApp, PortfolioApp } from "../../../shared/types/app";
import type { HomeLayout } from "../../../shared/types/layout";
import { HOME_PATH } from "../constants/navigation";
import { findSplitListApp, getScrollKey } from "../utils/navigation";
import { MobileScreen } from "./mobile-screen";

type MobileShellProps = {
	apps: readonly PortfolioApp[];
	active: ActiveApp;
	home: HomeLayout;
	formFactor: "tablet" | "mobile";
};

export function MobileShell({ apps, active, home, formFactor }: MobileShellProps) {
	const location = useLocation();
	const [initialLocation] = useState(location);
	const navigationType = useNavigationType();
	const { pathname, search, hash } = location;
	const navigate = useNavigate();
	const isHome = active.app.path === HOME_PATH;
	const listApp = !isHome && formFactor === "tablet" ? findSplitListApp(apps, active.app) : null;
	const shouldRestoreScroll = listApp === null && navigationType === "POP" && location !== initialLocation;
	const pageKey = isHome ? "home" : pathname;
	const screenKey = listApp ? `split:${listApp.id}` : pageKey;

	function replaceAddress(change: WindowAddressChange) {
		// 라우터가 다음 입력보다 늦게 그려지면 연속해서 누른 탭이 이전 주소를 읽는다
		navigate(
			{ pathname, search, ...change },
			{ replace: true, flushSync: true, preventScrollReset: change.search !== undefined }
		);
	}

	return (
		<AppWindowContext value={{ search, hash, replaceAddress, shouldRestoreScroll }}>
			<PresentationContext value="screen">
				<ScrollRestoration getKey={getScrollKey} />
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
