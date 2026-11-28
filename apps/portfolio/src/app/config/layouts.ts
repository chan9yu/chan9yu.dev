import { RemoteViewWidget, RemoteVsWidget } from "../../features/work/components/product-widgets";
import type { DesktopLayout, HomeLayout, Launcher } from "../../shared/types/layout";
import { ReadmeHomeWidget } from "../routes/readme-content";

const LAUNCHERS = {
	work: {
		label: "알서포트",
		icon: "folder-rsupport",
		target: { kind: "route", to: "/work" }
	},
	sideProjects: {
		label: "사이드 프로젝트",
		icon: "side-projects",
		target: { kind: "route", to: "/side" }
	},
	posts: {
		label: "글",
		icon: "posts",
		target: { kind: "route", to: "/posts" }
	},
	about: {
		label: "소개",
		icon: "about",
		target: { kind: "route", to: "/about" }
	},
	terminal: {
		label: "터미널",
		icon: "terminal",
		target: { kind: "window", appId: "terminal" }
	},
	mail: {
		label: "메일",
		icon: "mail",
		target: { kind: "external", href: "mailto:dev.cgyeo@gmail.com", newTab: false }
	},
	github: {
		label: "GitHub",
		icon: "github",
		target: { kind: "external", href: "https://github.com/chan9yu", newTab: true }
	},
	linkedin: {
		label: "LinkedIn",
		icon: "linkedin",
		target: { kind: "external", href: "https://www.linkedin.com/in/chan9yu/", newTab: true }
	},
	blog: {
		label: "블로그",
		icon: "blog",
		target: { kind: "external", href: "/", newTab: true }
	},
	resume: {
		label: "이력서",
		icon: "pdf",
		target: { kind: "unavailable" }
	}
} as const satisfies Record<string, Launcher>;

export const desktopLayout: DesktopLayout = {
	menuBar: [LAUNCHERS.work, LAUNCHERS.sideProjects, LAUNCHERS.posts, LAUNCHERS.about],
	dockGroups: [
		[LAUNCHERS.work, LAUNCHERS.sideProjects, LAUNCHERS.posts, LAUNCHERS.about, LAUNCHERS.terminal, LAUNCHERS.mail],
		[LAUNCHERS.github, LAUNCHERS.linkedin, LAUNCHERS.blog]
	],
	files: [
		{ label: "README.md", icon: "doc", target: { kind: "route", to: "/" } },
		{ label: "RemoteVS", icon: "folder-remotevs", target: { kind: "route", to: "/work/remotevs" } },
		{ label: "Remote View", icon: "folder-remote-view", target: { kind: "route", to: "/work/remote-view" } },
		{ label: "이력서.pdf", icon: "pdf", target: { kind: "unavailable" } }
	]
};

const HOME_APPS = [LAUNCHERS.sideProjects, LAUNCHERS.posts, LAUNCHERS.github, LAUNCHERS.linkedin, LAUNCHERS.blog];
const HOME_DOCK = [LAUNCHERS.work, LAUNCHERS.about, LAUNCHERS.mail, LAUNCHERS.resume];

function createHomeLayout(readmeSize: "medium" | "large"): HomeLayout {
	return {
		widgets: [
			{ id: "readme", size: readmeSize, label: "README", Widget: ReadmeHomeWidget },
			{ id: "remotevs", size: "small", label: "RemoteVS", Widget: RemoteVsWidget },
			{ id: "remote-view", size: "small", label: "Remote View", Widget: RemoteViewWidget }
		],
		apps: HOME_APPS,
		dock: HOME_DOCK
	};
}

export const mobileHome = createHomeLayout("medium");
export const tabletHome = createHomeLayout("large");
