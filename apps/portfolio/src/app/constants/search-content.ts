import { posts } from "../../features/posts/content/posts";
import { readmeSearchEntry } from "../../features/readme/content/readme";
import type { SearchItem, SearchMoreLink } from "../../features/search/types/search";
import { SIDE_PROJECTS } from "../../features/side-projects/content/side-projects";
import { productSearchEntries, projectSearchEntries } from "../../features/work/content/search-entries";
import { profile } from "../../shared/lib/profile";

function toRoute(to: string) {
	return {
		kind: "route",
		to
	} as const;
}

const PROJECT_ITEMS: SearchItem[] = projectSearchEntries.map(({ title, detail, keywords, to }) => ({
	group: "프로젝트",
	keywords,
	title,
	detail,
	target: toRoute(to)
}));

const POST_ITEMS: SearchItem[] = posts.map((post) => ({
	group: "글",
	title: post.title,
	detail: post.date,
	target: {
		kind: "external",
		href: post.href
	}
}));

const SIDE_PROJECT_ITEMS: SearchItem[] = SIDE_PROJECTS.map((project) => ({
	group: "사이드 프로젝트",
	title: project.name,
	detail: project.description,
	keywords: [project.headline, ...(project.keywords ?? [])].join(" "),
	target: toRoute(project.path)
}));

const PAGE_ITEMS: SearchItem[] = [
	{ group: "페이지", title: readmeSearchEntry.title, target: toRoute(readmeSearchEntry.to) },
	{ group: "페이지", title: "알서포트", target: toRoute("/work") },
	...productSearchEntries.map(({ title, detail, to }) => ({ group: "페이지", title, detail, target: toRoute(to) })),
	{ group: "페이지", title: "소개", detail: profile.role, target: toRoute("/about") }
];

export const SEARCH_ITEMS = [...PROJECT_ITEMS, ...POST_ITEMS, ...SIDE_PROJECT_ITEMS, ...PAGE_ITEMS];

export const ALL_PROJECTS_LINK: SearchMoreLink = {
	label: `프로젝트 ${PROJECT_ITEMS.length}개 모두 보기`,
	to: "/work"
};
