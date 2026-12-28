import { cn } from "@chan9yu/ui";
import { Search } from "lucide-react";
import { Link } from "react-router";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import type { HomeLayout } from "../../../shared/types/layout";
import { HomeApp } from "./home-app";
import { HomeIndicator } from "./home-indicator";
import { HomeWidget } from "./home-widget";
import { LaunchLink } from "./launch-link";
import { StatusBar } from "./status-bar";

type HomeScreenProps = {
	layout: HomeLayout;
	formFactor: "tablet" | "mobile";
	searchPath: string;
};

export function HomeScreen({ layout, formFactor, searchPath }: HomeScreenProps) {
	const isTablet = formFactor === "tablet";

	return (
		<div className="flex min-h-dvh flex-col px-safe-area">
			<StatusBar />
			<main className="relative isolate flex flex-1 flex-col">
				<div aria-hidden className="absolute inset-0 -z-10 bg-home-cells" />
				<h1 className="sr-only">홈</h1>
				<div
					className={cn(
						"grid home-focus-margin auto-rows-max justify-between pb-2",
						isTablet ? "grid-home-tablet gap-y-6 px-12 pt-6" : "grid-home-mobile gap-y-3 px-6 pt-2"
					)}
				>
					{layout.widgets.map((slot) => (
						<HomeWidget key={slot.id} slot={slot} />
					))}
					{layout.shortcuts && (
						<div className="col-span-full rounded-16 bg-bg-default px-3 py-2">{layout.shortcuts}</div>
					)}
					{layout.apps.map((app) => (
						<HomeApp key={app.label} app={app} iconSize={isTablet ? 64 : 60} />
					))}
				</div>
				<div className="sticky bottom-0 isolate mt-auto flex shrink-0 flex-col items-center bg-desktop-bg pt-2">
					<div aria-hidden className="absolute inset-0 -z-10 bg-home-cells" />
					<div className="flex w-full flex-col items-center gap-3 px-4">
						<Link
							to={searchPath}
							className={cn(
								"flex h-8 items-center gap-1.5 pr-3.5 pl-3",
								"rounded-16 border border-dock-edge bg-dock-glass",
								"text-caption-md text-desktop-text-dim focus-visible:control-focus"
							)}
						>
							<Search aria-hidden size={14} nonScalingStroke />
							검색
						</Link>
						<nav
							aria-label="독"
							className={cn(
								"flex rounded-32 border border-dock-edge bg-dock-glass py-3.5 shadow-dock backdrop-blur-md",
								isTablet ? "gap-11 px-6.5" : "w-full justify-between px-5"
							)}
						>
							{layout.dock.map((item) => (
								<LaunchLink
									key={item.label}
									launch={item.target}
									label={item.label}
									className="shrink-0 rounded-12 focus-visible:control-focus"
								>
									<AppIcon name={item.icon} size={60} />
								</LaunchLink>
							))}
						</nav>
					</div>
					<HomeIndicator />
				</div>
			</main>
		</div>
	);
}
