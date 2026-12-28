import type { ComponentType } from "react";

export type AppId =
	| "readme"
	| "work"
	| "product"
	| "project-doc"
	| "about"
	| "side-projects"
	| "side-project-doc"
	| "posts"
	| "search"
	| "terminal";

export type AppIconName =
	| "folder-rsupport"
	| "folder-remotevs"
	| "folder-remote-view"
	| "doc"
	| "pdf"
	| "side-projects"
	| "posts"
	| "about"
	| "terminal"
	| "mail"
	| "github"
	| "linkedin"
	| "blog";

export type AppParams = Readonly<Record<string, string | undefined>>;

export type AppContentProps = {
	params: AppParams;
};

export type WindowPresentation = {
	kind: "window";
	width: number;
	height: number;
	x: number;
	y: number;
	surface?: "terminal";
};

export type PalettePresentation = {
	kind: "palette";
	width: number;
	top: number;
};

type DesktopPresentation = WindowPresentation | PalettePresentation;

type ScreenHeader = "large-title" | "none";

export type PortfolioApp = {
	id: AppId;
	path: string | null;
	getTitle: (params: AppParams) => string | null;
	desktop: DesktopPresentation;
	Content: ComponentType<AppContentProps>;
	parent?: AppId;
	shouldSplitOnTablet?: boolean;
	screenHeader?: ScreenHeader;
};

export type ActiveApp = {
	title: string;
	app: PortfolioApp;
	params: AppParams;
};
