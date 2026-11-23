import type { ComponentType } from "react";

import type { AppIconName } from "./app";

export type LaunchTarget =
	| { kind: "route"; to: string }
	| { kind: "window"; appId: "terminal" }
	| { kind: "external"; href: string; newTab: boolean }
	| { kind: "unavailable" };

export interface MenuItem {
	label: string;
	target: LaunchTarget;
}

export interface Launcher extends MenuItem {
	icon: AppIconName;
}

export type WidgetSize = "small" | "medium" | "large";

export type WidgetContentProps = {
	size: WidgetSize;
};

export interface WidgetSlot {
	id: string;
	size: WidgetSize;
	label: string;
	Widget: ComponentType<WidgetContentProps>;
}

export interface DesktopLayout {
	menuBar: readonly MenuItem[];
	dockGroups: readonly (readonly Launcher[])[];
	files: readonly Launcher[];
}

export interface HomeLayout {
	widgets: readonly WidgetSlot[];
	apps: readonly Launcher[];
	dock: readonly Launcher[];
}
