import type { ActiveApp } from "../../../shared/types/app";
import type { BackTarget } from "../types/navigation";
import { HomeIndicator } from "./home-indicator";
import { NavigationBar } from "./navigation-bar";
import { ScreenContent } from "./screen-content";
import { StatusBar } from "./status-bar";

type AppScreenProps = {
	active: ActiveApp;
	back: BackTarget;
	searchPath: string;
};

export function AppScreen({ active, back, searchPath }: AppScreenProps) {
	return (
		<div className="flex min-h-dvh flex-col px-safe-area">
			<header className="sticky top-0 z-10 bg-desktop-bg">
				<StatusBar />
				{active.app.screenHeader !== "none" && <NavigationBar back={back} searchPath={searchPath} />}
			</header>
			<main data-print-page className="flex-1 screen-scroll-margin">
				<ScreenContent app={active.app} title={active.title} params={active.params} />
			</main>
			<HomeIndicator />
		</div>
	);
}
