import { cn } from "@dev-blog/ui";
import { Search } from "lucide-react";
import { useId } from "react";
import { Link } from "react-router";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import type { HomeLayout, Launcher, WidgetSize, WidgetSlot } from "../../../shared/types/layout";
import { HomeIndicator } from "./home-indicator";
import { LaunchLink } from "./launch-link";
import { StatusBar } from "./status-bar";

const FOCUS_RING_CLASS = "focus-visible:outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2";

const WIDGET_CLASSES: Record<WidgetSize, { cell: string; frame: string }> = {
	small: { cell: "col-span-2", frame: "aspect-square" },
	medium: { cell: "col-span-4", frame: "h-38.5" },
	large: { cell: "col-span-4 row-span-2", frame: "flex-1" }
};

const HOME_GRID_CLASSES = {
	mobile: "grid-home-mobile gap-y-4.5 px-6 pt-2.5",
	tablet: "grid-home-tablet gap-y-6 px-12 pt-6"
} as const;

const DOCK_CLASSES = {
	mobile: "w-full justify-between px-7",
	tablet: "gap-11 px-6.5"
} as const;

type HomeScreenProps = {
	layout: HomeLayout;
	formFactor: "tablet" | "mobile";
	searchPath: string;
};

export function HomeScreen({ layout, formFactor, searchPath }: HomeScreenProps) {
	return (
		<div className="px-safe-area flex min-h-dvh flex-col">
			<StatusBar />
			<main className="relative isolate flex flex-1 flex-col">
				<div aria-hidden className="bg-home-cells absolute inset-0 -z-10" />
				<h1 className="sr-only">홈</h1>
				<div className={cn("grid justify-between", HOME_GRID_CLASSES[formFactor])}>
					{layout.widgets.map((slot) => (
						<HomeWidget key={slot.id} slot={slot} />
					))}
					{layout.apps.map((app) => (
						<HomeApp key={app.label} app={app} iconSize={formFactor === "tablet" ? 64 : 60} />
					))}
				</div>
				<div className="sticky bottom-0 mt-auto flex flex-col items-center pt-8">
					<div className="flex w-full flex-col items-center gap-3 px-4">
						<Link
							to={searchPath}
							className={cn(
								"rounded-16 border-dock-edge bg-dock-glass text-caption-md text-desktop-text-dim flex h-8 items-center gap-1.5 border pr-3.5 pl-3",
								FOCUS_RING_CLASS
							)}
						>
							<Search aria-hidden size={14} nonScalingStroke />
							검색
						</Link>
						<nav
							aria-label="독"
							className={cn(
								"rounded-32 border-dock-edge bg-dock-glass shadow-dock flex border py-3.5 backdrop-blur-md",
								DOCK_CLASSES[formFactor]
							)}
						>
							{layout.dock.map((item) => (
								<LaunchLink
									key={item.label}
									launch={item.target}
									label={item.label}
									className={cn("rounded-12 shrink-0", FOCUS_RING_CLASS)}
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

type HomeWidgetProps = {
	slot: WidgetSlot;
};

function HomeWidget({ slot }: HomeWidgetProps) {
	const labelId = useId();
	const { Widget } = slot;
	const { cell, frame } = WIDGET_CLASSES[slot.size];

	return (
		<div role="group" aria-labelledby={labelId} className={cn("flex flex-col items-center gap-1.5", cell)}>
			<div className={cn("w-full", frame)}>
				<Widget size={slot.size} />
			</div>
			<span id={labelId} className="text-caption-md text-desktop-text">
				{slot.label}
			</span>
		</div>
	);
}

type HomeAppProps = {
	app: Launcher;
	iconSize: 60 | 64;
};

function HomeApp({ app, iconSize }: HomeAppProps) {
	return (
		<LaunchLink
			launch={app.target}
			className={cn("rounded-12 flex flex-col items-center gap-1.5 justify-self-center", FOCUS_RING_CLASS)}
		>
			<AppIcon name={app.icon} size={iconSize} />
			<span className="text-caption-md text-desktop-text whitespace-nowrap">{app.label}</span>
		</LaunchLink>
	);
}
