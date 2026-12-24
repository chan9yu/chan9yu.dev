import folderRemoteView from "../../../shared/assets/svgs/folder-remote-view.svg";
import folderRemoteVs from "../../../shared/assets/svgs/folder-remotevs.svg";
import type { ProductSlug } from "../content/products";
import { PRODUCTS } from "../content/products";
import { PROJECTS_BY_PRODUCT } from "../content/projects";
import { hasReadmeLine } from "../utils/readme-project";

export const PRODUCT_FOLDER_ICONS: Record<ProductSlug, string> = {
	remotevs: folderRemoteVs,
	"remote-view": folderRemoteView
};

export const PRODUCT_SHORTCUTS = PRODUCTS.map((product) => {
	const projects = PROJECTS_BY_PRODUCT[product.slug];

	return {
		product,
		projectCount: projects.length,
		readmeProjects: projects.filter(hasReadmeLine)
	};
});
