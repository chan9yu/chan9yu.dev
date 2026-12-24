import { ViewTransition } from "react";
import { useLocation } from "react-router";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import type { ActiveApp, AppParams, PortfolioApp } from "../../../shared/types/app";
import type { BackTarget } from "../types/navigation";
import { HomeIndicator } from "./home-indicator";
import { NavigationBar } from "./navigation-bar";
import { ScreenContent } from "./screen-content";
import { StatusBar } from "./status-bar";

type SplitScreenProps = {
	list: { app: PortfolioApp; title: string; back: BackTarget };
	detail: ActiveApp | null;
	params: AppParams;
	searchPath: string;
};

export function SplitScreen({ list, detail, params, searchPath }: SplitScreenProps) {
	const { pathname } = useLocation();

	return (
		<div className="flex h-dvh flex-col px-safe-area">
			<StatusBar />
			<main className="flex min-h-0 flex-1">
				<section aria-label={list.title} className="flex w-93.75 shrink-0 flex-col border-r border-border-default">
					<NavigationBar back={list.back} />
					<div className="relative flex-1 overflow-y-auto">
						<ScreenContent app={list.app} title={list.title} params={params} />
					</div>
				</section>
				<section aria-label={detail?.title} className="flex min-w-0 flex-1 flex-col">
					<NavigationBar searchPath={searchPath} />
					<ViewTransition key={pathname} enter="screen-enter" exit="screen-exit" default="none">
						<div className="relative flex-1 overflow-y-auto">
							{detail ? (
								<ScreenContent app={detail.app} title={detail.title} params={detail.params} />
							) : (
								<div className="flex h-full flex-col items-center justify-center gap-3 px-8 pb-11">
									<AppIcon name="doc" size={40} />
									<p className="text-small-md text-text-tertiary">왼쪽 목록에서 문서를 고르세요</p>
								</div>
							)}
						</div>
					</ViewTransition>
				</section>
			</main>
			<HomeIndicator />
		</div>
	);
}
