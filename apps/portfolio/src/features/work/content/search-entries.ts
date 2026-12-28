import { PRODUCT_BY_SLUG, PRODUCTS, toProductPath } from "./products";
import { PROJECT_TOPICS, PROJECTS, toProjectFileName } from "./projects";

export const projectSearchEntries = PROJECTS.map((project) => ({
	title: toProjectFileName(project),
	detail: project.result,
	keywords: [
		PRODUCT_BY_SLUG[project.product].name,
		PROJECT_TOPICS[project.topic],
		project.headline,
		...(project.keywords ?? [])
	].join(" "),
	to: project.path
}));

export const productSearchEntries = PRODUCTS.map((product) => ({
	title: product.name,
	detail: product.service,
	to: toProductPath(product)
}));
