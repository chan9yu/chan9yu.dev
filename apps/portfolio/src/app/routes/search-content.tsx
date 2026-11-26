import { posts } from "../../features/posts/content/posts";
import { readmeSearchEntry } from "../../features/readme/content/readme";
import { SearchPanel } from "../../features/search/components/search-panel";
import type { SearchItem, SearchMoreLink } from "../../features/search/types/search";
import { featuredProject, otherProjects } from "../../features/side-projects/content/side-projects";
import { productSearchEntries, projectSearchEntries } from "../../features/work/content/search-entries";
import { profile } from "../../shared/lib/profile";

const toRoute = (to: string) => ({ kind: "route", to }) as const;

const projectItems: SearchItem[] = projectSearchEntries.map(({ title, detail, to }) => ({
	group: "프로젝트",
	title,
	detail,
	target: toRoute(to)
}));

const postItems: SearchItem[] = posts.map((post) => ({
	group: "글",
	title: post.title,
	detail: post.date,
	target: { kind: "external", href: post.href }
}));

const sideProjectItems: SearchItem[] = [featuredProject, ...otherProjects].map((project) => ({
	group: "사이드 프로젝트",
	title: project.name,
	detail: project.description,
	target: toRoute("/side")
}));

const pageItems: SearchItem[] = [
	{ group: "페이지", title: readmeSearchEntry.title, target: toRoute(readmeSearchEntry.to) },
	{ group: "페이지", title: "알서포트", target: toRoute("/work") },
	...productSearchEntries.map(({ title, detail, to }) => ({ group: "페이지", title, detail, target: toRoute(to) })),
	{ group: "페이지", title: "소개", detail: profile.role, target: toRoute("/about") }
];

const SEARCH_ITEMS = [...projectItems, ...postItems, ...sideProjectItems, ...pageItems];

const ALL_PROJECTS_LINK: SearchMoreLink = { label: `프로젝트 ${projectItems.length}개 모두 보기`, to: "/work" };

export function SearchContent() {
	return <SearchPanel items={SEARCH_ITEMS} moreLink={ALL_PROJECTS_LINK} />;
}
