import { findSideProject } from "../../features/side-projects/content/side-projects";
import { findProduct } from "../../features/work/content/products";
import { findProject, toProjectFileName } from "../../features/work/content/projects";
import type { PortfolioApp } from "../../shared/types/app";
import { lazyPage } from "../loading/lazy-page";
import { ReadmeContent } from "../routes/readme-content";
import { SearchContent } from "../routes/search-content";
import { TerminalContent } from "../routes/terminal-content";

export const portfolioApps: readonly PortfolioApp[] = [
	{
		id: "readme",
		path: "/",
		getTitle: () => "README.md",
		desktop: { kind: "window", width: 960, height: 612, x: 172, y: 60 },
		Content: ReadmeContent
	},
	{
		id: "work",
		path: "/work",
		getTitle: () => "알서포트",
		desktop: { kind: "window", width: 1000, height: 602, x: 220, y: 72 },
		Content: lazyPage(() => import("../../features/work/components/work-page").then((module) => module.WorkPage)),
		screenHeader: "large-title"
	},
	{
		id: "product",
		path: "/work/:product",
		getTitle: ({ product }) => findProduct(product)?.name ?? null,
		desktop: { kind: "window", width: 1080, height: 620, x: 116, y: 52 },
		Content: lazyPage(() => import("../routes/product-content").then((module) => module.ProductContent)),
		parent: "work"
	},
	{
		id: "project-doc",
		path: "/work/:product/:doc",
		getTitle: ({ product, doc }) => {
			const project = findProject(product, doc);
			return project === undefined ? null : toProjectFileName(project);
		},
		desktop: { kind: "window", width: 1080, height: 620, x: 116, y: 52 },
		Content: lazyPage(() => import("../routes/project-doc-content").then((module) => module.ProjectDocContent)),
		parent: "work",
		shouldSplitOnTablet: true
	},
	{
		id: "about",
		path: "/about",
		getTitle: () => "소개",
		desktop: { kind: "window", width: 760, height: 620, x: 48, y: 52 },
		Content: lazyPage(() => import("../../features/about/components/about-page").then((module) => module.AboutPage)),
		screenHeader: "large-title"
	},
	{
		id: "side-projects",
		path: "/side",
		getTitle: () => "사이드 프로젝트",
		desktop: { kind: "window", width: 960, height: 620, x: 124, y: 52 },
		Content: lazyPage(() =>
			import("../../features/side-projects/components/side-projects-page").then((module) => module.SideProjectsPage)
		),
		screenHeader: "large-title"
	},
	{
		id: "side-project-doc",
		path: "/side/:project",
		getTitle: ({ project }) => {
			const entry = findSideProject(project);
			return entry ? `${entry.name}.md` : null;
		},
		desktop: { kind: "window", width: 1080, height: 620, x: 116, y: 52 },
		Content: lazyPage(() => import("../routes/side-project-content").then((module) => module.SideProjectContent)),
		parent: "side-projects",
		shouldSplitOnTablet: true
	},
	{
		id: "posts",
		path: "/posts",
		getTitle: () => "글",
		desktop: { kind: "window", width: 440, height: 540, x: 824, y: 112 },
		Content: lazyPage(() => import("../../features/posts/components/posts-page").then((module) => module.PostsPage)),
		screenHeader: "large-title"
	},
	{
		id: "search",
		path: "/search",
		getTitle: () => "검색",
		desktop: { kind: "palette", width: 640, top: 128 },
		Content: SearchContent,
		screenHeader: "none"
	},
	{
		id: "terminal",
		path: null,
		getTitle: () => "터미널",
		desktop: { kind: "window", width: 720, height: 596, x: 470, y: 78, surface: "terminal" },
		Content: TerminalContent
	}
];
