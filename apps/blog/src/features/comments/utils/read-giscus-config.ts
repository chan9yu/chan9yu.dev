import { GISCUS_CONFIG } from "../constants/giscus";

export function readGiscusConfig() {
	const { repo, repoId, category, categoryId } = GISCUS_CONFIG;

	if (!repo || !repoId || !category || !categoryId) return null;
	if (!repo.includes("/")) return null;

	return {
		repo,
		repoId,
		category,
		categoryId
	};
}
