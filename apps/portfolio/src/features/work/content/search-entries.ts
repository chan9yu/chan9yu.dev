import { PRODUCTS, toProductPath } from "./products";
import { PROJECTS, toProjectFileName, toProjectPath } from "./projects";

export const projectSearchEntries = PROJECTS.map((project) => ({
	title: toProjectFileName(project),
	detail: project.result,
	to: toProjectPath(project)
}));

export const productSearchEntries = PRODUCTS.map((product) => ({
	title: product.name,
	detail: product.service,
	to: toProductPath(product)
}));
