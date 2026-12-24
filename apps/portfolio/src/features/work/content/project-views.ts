import type { ProductSlug } from "./products";
import { PRODUCTS } from "./products";
import type { Project } from "./projects";
import { PROJECTS, PROJECTS_BY_PRODUCT } from "./projects";

export type ProjectViewId = "all" | "featured" | ProductSlug;

export type ProjectView = {
	id: ProjectViewId;
	label: string;
	projects: readonly Project[];
};

export const ALL_PROJECTS_VIEW: ProjectView = {
	id: "all",
	label: "전체",
	projects: PROJECTS
};

export const PROJECT_VIEWS: readonly ProjectView[] = [
	ALL_PROJECTS_VIEW,
	{
		id: "featured",
		label: "대표",
		projects: PROJECTS.filter((project) => project.featured)
	},
	...PRODUCTS.map(({ slug, name }) => ({
		id: slug,
		label: name,
		projects: PROJECTS_BY_PRODUCT[slug]
	}))
];
