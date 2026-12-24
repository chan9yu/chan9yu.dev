import { cn } from "@dev-blog/ui";
import { Pin } from "lucide-react";
import { Fragment } from "react";

import type { Launcher } from "../../../shared/types/layout";
import { useDockVisibility } from "../hooks/use-dock-visibility";
import type { OpenWindowHandler } from "../types/window";
import { DockDivider } from "./dock-divider";
import { DockItem } from "./dock-item";

type DockProps = {
	groups: readonly (readonly Launcher[])[];
	openKeys: ReadonlySet<string>;
	isPinned: boolean;
	toRouteHref: (to: string) => string;
	onTogglePinned: () => void;
	onOpenWindow: OpenWindowHandler;
};

export function Dock({ groups, openKeys, isPinned, toRouteHref, onTogglePinned, onOpenWindow }: DockProps) {
	const {
		isShown,
		handleReveal,
		handleScheduleHide,
		handleDockPointerEnter,
		handleDockPointerLeave,
		handleTogglePinned
	} = useDockVisibility(isPinned, onTogglePinned);

	return (
		<>
			{!isPinned && (
				<div
					aria-hidden
					onPointerEnter={handleReveal}
					onPointerLeave={handleScheduleHide}
					className="fixed inset-x-0 bottom-0 z-40 h-1"
				/>
			)}
			<div
				onPointerEnter={handleDockPointerEnter}
				onPointerLeave={handleDockPointerLeave}
				className={cn(
					"fixed bottom-0 left-1/2 z-40 -translate-x-1/2 pb-3",
					"duration-base ease-move motion-safe:transition-transform",
					!isShown && "translate-y-full has-focus-visible:translate-y-0"
				)}
			>
				<nav
					aria-label="독"
					data-dock-panel
					className={cn(
						"flex items-start px-2.5 pt-2.5 pb-1.5",
						"rounded-24 border border-dock-edge bg-dock-glass shadow-dock backdrop-blur-md"
					)}
				>
					{groups.map((group, groupIndex) => (
						<Fragment key={group.map((launcher) => launcher.label).join()}>
							{groupIndex > 0 && <DockDivider />}
							{group.map((launcher) => (
								<DockItem
									key={launcher.label}
									launcher={launcher}
									openKeys={openKeys}
									toRouteHref={toRouteHref}
									onOpenWindow={onOpenWindow}
								/>
							))}
						</Fragment>
					))}
					<DockDivider />
					<span className="flex w-17 shrink-0 flex-col items-center gap-1">
						<span className="grid size-14 place-items-center">
							<button
								type="button"
								aria-label="독 고정"
								aria-pressed={isPinned}
								onClick={handleTogglePinned}
								className={cn(
									"grid size-9 place-items-center rounded-12",
									"cursor-pointer focus-visible:control-focus",
									isPinned ? "bg-accent-subtle text-accent-default" : "text-desktop-text-dim hover:bg-bg-muted"
								)}
							>
								<Pin aria-hidden size={18} strokeWidth={1.5} nonScalingStroke />
							</button>
						</span>
						<span aria-hidden className="size-1.25" />
					</span>
				</nav>
			</div>
		</>
	);
}
