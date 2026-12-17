import { Suspense } from "react";
import { Navigate, useMatches } from "react-router";

import { DesktopShell } from "../../features/desktop/components/desktop-shell";
import { MobileShell } from "../../features/mobile/components/mobile-shell";
import { useFormFactor } from "../../shared/hooks/use-form-factor";
import type { ActiveApp } from "../../shared/types/app";
import { desktopLayout, mobileHome, tabletHome } from "../config/layouts";
import { portfolioApps } from "../config/portfolio-apps";
import { PageLoading } from "../loading/page-loading";

export function PortfolioRoot() {
	const formFactor = useFormFactor();
	const matches = useMatches();
	const leafMatch = matches.at(-1);
	const app = portfolioApps.find((candidate) => candidate.id === leafMatch?.id);

	if (leafMatch === undefined || app === undefined) {
		throw new Error(`라우트 ${leafMatch?.id}에 해당하는 앱이 앱 목록에 없다`);
	}

	const title = app.getTitle(leafMatch.params);
	if (title === null) {
		return <Navigate to="/" replace />;
	}

	const active: ActiveApp = {
		app,
		params: leafMatch.params,
		title
	};

	if (formFactor === "desktop") {
		return <DesktopShell apps={portfolioApps} active={active} layout={desktopLayout} />;
	}

	return (
		<Suspense fallback={<PageLoading />}>
			<MobileShell
				apps={portfolioApps}
				active={active}
				home={formFactor === "tablet" ? tabletHome : mobileHome}
				formFactor={formFactor}
			/>
		</Suspense>
	);
}
