import { ReadmeWidget } from "../../features/readme/components/readme-widget";
import { SideShortcuts } from "../../features/side-projects/components/side-shortcuts";
import { FeaturedProjectList } from "../../features/work/components/featured-project-list";
import { HomeWidgetProjectLinks } from "../../features/work/components/home-widget-project-links";
import { ProductWidget } from "../../features/work/components/product-widget";
import { REMOTE_VIEW, REMOTE_VS } from "../../features/work/content/products";
import { resumeUrl } from "../../shared/lib/resume";
import type { DesktopLayout, HomeLayout, Launcher } from "../../shared/types/layout";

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
	}
} as const satisfies Record<string, Launcher>;

const resumeLinks: Launcher[] = resumeUrl
	? [{ label: "이력서", icon: "pdf", target: { kind: "external", href: resumeUrl, newTab: true } }]
	: [];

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
		...resumeLinks.map((link) => ({ ...link, label: "이력서.pdf" }))
	]
};

const HOME_APPS = [LAUNCHERS.posts, LAUNCHERS.github, LAUNCHERS.linkedin, LAUNCHERS.blog];
const HOME_DOCK = [LAUNCHERS.work, LAUNCHERS.about, LAUNCHERS.mail, ...resumeLinks];

function createHomeLayout(readmeSize: "medium" | "large"): HomeLayout {
	return {
		shortcuts: readmeSize === "medium" && <SideShortcuts />,
		widgets: [
			{
				id: "readme",
				size: readmeSize,
				label: "README",
				content: (
					<ReadmeWidget
						size={readmeSize}
						projects={
							<>
								<HomeWidgetProjectLinks />
								<div className="mt-2 border-t border-border-subtle pt-2">
									<SideShortcuts />
								</div>
							</>
						}
					/>
				)
			},
			{ id: "remotevs", size: "small", label: "RemoteVS", content: <ProductWidget product={REMOTE_VS} /> },
			{ id: "remote-view", size: "small", label: "Remote View", content: <ProductWidget product={REMOTE_VIEW} /> }
		],
		apps: HOME_APPS,
		dock: HOME_DOCK
	};
}

export const mobileHome = createHomeLayout("medium");
export const tabletHome: HomeLayout = {
	...createHomeLayout("large"),
	apps: [LAUNCHERS.sideProjects, ...HOME_APPS],
	previews: {
		work: (
			<div className="p-5 break-keep">
				<FeaturedProjectList />
			</div>
		)
	}
};
