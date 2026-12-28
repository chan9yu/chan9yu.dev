import { getApp, requireAppPath, requireAppTitle } from "../../../shared/lib/app-registry";
import type { ActiveApp, PortfolioApp } from "../../../shared/types/app";
import type { HomeLayout } from "../../../shared/types/layout";
import { toBackTarget } from "../utils/navigation";
import { AppScreen } from "./app-screen";
import { HomeScreen } from "./home-screen";
import { SplitScreen } from "./split-screen";

type MobileScreenProps = {
	apps: readonly PortfolioApp[];
	active: ActiveApp;
	home: HomeLayout;
	formFactor: "tablet" | "mobile";
	isHome: boolean;
	listApp: PortfolioApp | null;
	search: string;
};

export function MobileScreen({ apps, active, home, formFactor, isHome, listApp, search }: MobileScreenProps) {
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

		return (
			<SplitScreen
				preview={home.previews?.[listApp.id]}
				list={list}
				detail={detail}
				params={active.params}
				searchPath={searchPath}
			/>
		);
	}

	return <AppScreen active={active} back={back} searchPath={searchPath} />;
}
