import type { ComponentType } from "react";

export type AppId =
	"readme" | "work" | "product" | "project-doc" | "about" | "side-projects" | "posts" | "search" | "terminal";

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

export type DesktopPresentation =
	| { kind: "window"; width: number; height: number; x: number; y: number; surface?: "terminal" }
	| { kind: "palette"; width: number; top: number };

export type ScreenHeader = "large-title" | "none";

export interface PortfolioApp {
	id: AppId;
	path: string | null;
	getTitle: (params: AppParams) => string | null;
	desktop: DesktopPresentation;
	Content: ComponentType<AppContentProps>;
	parent?: AppId;
	splitOnTablet?: boolean;
	screenHeader?: ScreenHeader;
}

export interface ActiveApp {
	title: string;
	app: PortfolioApp;
	params: AppParams;
}
