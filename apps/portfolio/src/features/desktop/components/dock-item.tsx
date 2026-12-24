import { cn } from "@dev-blog/ui";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import type { Launcher } from "../../../shared/types/layout";
import type { OpenWindowHandler } from "../types/window";
import { toLauncherKey } from "../utils/to-launcher-key";
import { DockTooltip } from "./dock-tooltip";
import { LaunchControl } from "./launch-control";

type DockItemProps = {
	launcher: Launcher;
	openKeys: ReadonlySet<string>;
	toRouteHref: (to: string) => string;
	onOpenWindow: OpenWindowHandler;
};

export function DockItem({ launcher, openKeys, toRouteHref, onOpenWindow }: DockItemProps) {
	const key = toLauncherKey(launcher);
	const isExternal = launcher.target.kind === "external" && launcher.target.newTab;
	const isOpen = key !== null && openKeys.has(key);

	return (
		<LaunchControl
			target={launcher.target}
			label={isExternal ? `${launcher.label} (새 탭)` : launcher.label}
			toRouteHref={toRouteHref}
			onOpenWindow={onOpenWindow}
			className={cn(
				"dock-item group relative flex w-17 shrink-0 flex-col items-center gap-1",
				"cursor-pointer outline-none"
			)}
		>
			<span
				data-dock-icon={key ?? undefined}
				className={cn(
					"dock-icon flex rounded-16 group-focus-visible:outline-2",
					"group-focus-visible:outline-offset-2 group-focus-visible:outline-focus-ring"
				)}
			>
				<AppIcon name={launcher.icon} size={56} />
			</span>
			<span className={cn("size-1.25 rounded-full bg-text-primary", !isOpen && "opacity-0")} />
			<DockTooltip label={launcher.label} isExternal={isExternal} />
		</LaunchControl>
	);
}
