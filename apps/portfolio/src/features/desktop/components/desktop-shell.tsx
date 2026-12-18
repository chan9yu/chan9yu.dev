import type { ActiveApp, PortfolioApp } from "../../../shared/types/app";
import type { DesktopLayout } from "../../../shared/types/layout";
import { EMPTY_HINT_ID } from "../constants/desktop-shell";
import { useDesktopWindows } from "../hooks/use-desktop-windows";
import { DesktopFiles } from "./desktop-files";
import { DesktopWindow } from "./desktop-window";
import { Dock } from "./dock";
import { EmptyDesktopHint } from "./empty-desktop-hint";
import { MenuBar } from "./menu-bar";
import { SearchOverlay } from "./search-overlay";
import { Wallpaper } from "./wallpaper";

type DesktopShellProps = {
	apps: readonly PortfolioApp[];
	active: ActiveApp;
	layout: DesktopLayout;
};

export function DesktopShell({ apps, active, layout }: DesktopShellProps) {
	const desktop = useDesktopWindows(apps, active);

	return (
		<div
			className="fixed inset-0 overflow-hidden"
			onClickCapture={desktop.handleClickCapture}
			onKeyDownCapture={desktop.handleKeyDownCapture}
		>
			<Wallpaper shouldPlayIntro={desktop.shouldPlayIntro} />
			<MenuBar
				items={layout.menuBar}
				currentPath={desktop.activeMenuPath}
				toRouteHref={desktop.toLaunchHref}
				onOpenSearch={desktop.openSearch}
				onOpenWindow={desktop.openWindow}
			/>
			<main className="pointer-events-none fixed inset-0 z-10">
				<DesktopFiles files={layout.files} toRouteHref={desktop.toLaunchHref} onOpenWindow={desktop.openWindow} />
				{desktop.stack.length === 0 && <EmptyDesktopHint id={EMPTY_HINT_ID} />}
				{desktop.stack.map((entry, stackIndex) => (
					<DesktopWindow
						key={entry.key}
						entry={entry}
						rect={desktop.getWindowRect(entry)}
						stackIndex={stackIndex + 1}
						isFront={desktop.frontKey === entry.key}
						parent={desktop.toWindowParent(entry.app)}
						viewport={desktop.viewport}
						isMotionAllowed={desktop.isMotionAllowed}
						onFocus={desktop.focusWindow}
						onClose={desktop.closeWindow}
						onReplaceAddress={desktop.replaceAddress}
						onMinimize={desktop.minimizeWindow}
						dispatch={desktop.dispatch}
					/>
				))}
			</main>
			<Dock
				groups={layout.dockGroups}
				openKeys={desktop.openDockKeys}
				toRouteHref={desktop.toDockHref}
				isPinned={desktop.isPinned}
				onTogglePinned={desktop.togglePinned}
				onOpenWindow={desktop.openWindow}
			/>
			{active.app.desktop.kind === "palette" && (
				<SearchOverlay
					title={active.title}
					placement={active.app.desktop}
					Content={active.app.Content}
					params={active.params}
					onClose={desktop.closeSearch}
				/>
			)}
		</div>
	);
}
