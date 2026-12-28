import type { ReactNode } from "react";

import type { AppIconName } from "./app";

type RouteTarget = {
	kind: "route";
	to: string;
};

export type WindowTarget = {
	kind: "window";
	appId: "terminal";
};

type ExternalTarget = {
	kind: "external";
	href: string;
	newTab: boolean;
};

export type LaunchTarget = RouteTarget | WindowTarget | ExternalTarget;

export type MenuItem = {
	label: string;
	target: LaunchTarget;
};

export type Launcher = MenuItem & {
	icon: AppIconName;
};

export type WidgetSize = "small" | "medium" | "large";

export type WidgetSlot = {
	id: string;
	size: WidgetSize;
	label: string;
	content: ReactNode;
};

export type DesktopLayout = {
	menuBar: readonly MenuItem[];
	dockGroups: readonly (readonly Launcher[])[];
	files: readonly Launcher[];
};

export type HomeLayout = {
	widgets: readonly WidgetSlot[];
	shortcuts: ReactNode;
	previews?: Readonly<Record<string, ReactNode>>;
	apps: readonly Launcher[];
	dock: readonly Launcher[];
};
