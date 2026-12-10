import { cn } from "@dev-blog/ui";
import { ArrowUpRight, Pin } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import type { Launcher } from "../../../shared/types/layout";
import type { OpenWindowHandler } from "./launch-control";
import { LaunchControl } from "./launch-control";

const HIDE_DELAY_MS = 400;

function toLauncherKey(launcher: Launcher) {
	switch (launcher.target.kind) {
		case "route":
			return launcher.target.to;
		case "window":
			return launcher.target.appId;
		case "external":
		case "unavailable":
			return null;
	}
}

function DockDivider() {
	return (
		<span aria-hidden className="flex shrink-0 px-2.5 pt-2">
			<span className="h-10 w-px bg-desktop-text-dim opacity-40" />
		</span>
	);
}

type DockTooltipProps = {
	label: string;
	isExternal: boolean;
};

function DockTooltip({ label, isExternal }: DockTooltipProps) {
	return (
		<span
			aria-hidden
			className={cn(
				"absolute bottom-full left-1/2 mb-3.25 flex -translate-x-1/2 flex-col items-center",
				"pointer-events-none opacity-0 duration-fast",
				"group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity"
			)}
		>
			<span
				className={cn(
					"flex items-center gap-0.5 px-2.5 py-1.5",
					"rounded-8 bg-bg-inverse",
					"text-caption-md whitespace-nowrap text-text-inverse"
				)}
			>
				{label}
				{isExternal && <ArrowUpRight size={14} nonScalingStroke />}
			</span>
			<svg viewBox="0 0 14 7" className="h-1.75 w-3.5 fill-bg-inverse">
				<path d="M0 0H14L8.4 5.9C8.026 6.266 7.524 6.472 7 6.472C6.476 6.472 5.974 6.266 5.6 5.9L0 0Z" />
			</svg>
		</span>
	);
}

type DockProps = {
	groups: readonly (readonly Launcher[])[];
	openKeys: ReadonlySet<string>;
	isPinned: boolean;
	toRouteHref: (to: string) => string;
	onTogglePinned: () => void;
	onOpenWindow: OpenWindowHandler;
};

export function Dock({ groups, openKeys, isPinned, toRouteHref, onTogglePinned, onOpenWindow }: DockProps) {
	const [isRevealed, setIsRevealed] = useState(false);
	const hideTimerRef = useRef<number>(null);
	const isPointerOverDockRef = useRef(false);
	const isShown = isPinned || isRevealed;

	useEffect(() => () => cancelScheduledHide(), []);

	function cancelScheduledHide() {
		if (hideTimerRef.current !== null) {
			window.clearTimeout(hideTimerRef.current);
			hideTimerRef.current = null;
		}
	}

	function revealDock() {
		cancelScheduledHide();
		setIsRevealed(true);
	}

	function scheduleHide() {
		cancelScheduledHide();
		hideTimerRef.current = window.setTimeout(() => setIsRevealed(false), HIDE_DELAY_MS);
	}

	const handleDockPointerEnter = () => {
		isPointerOverDockRef.current = true;
		if (!isPinned) {
			revealDock();
		}
	};

	const handleDockPointerLeave = () => {
		isPointerOverDockRef.current = false;
		if (!isPinned) {
			scheduleHide();
		}
	};

	const handleTogglePinned = () => {
		setIsRevealed(isPointerOverDockRef.current);
		onTogglePinned();
	};

	return (
		<>
			{!isPinned && (
				<div
					aria-hidden
					onPointerEnter={revealDock}
					onPointerLeave={scheduleHide}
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
							{group.map((launcher) => {
								const key = toLauncherKey(launcher);
								const isExternal = launcher.target.kind === "external" && launcher.target.newTab;
								const isOpen = key !== null && openKeys.has(key);

								return (
									<LaunchControl
										key={launcher.label}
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
							})}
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
