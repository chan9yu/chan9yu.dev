export const GISCUS_ORIGIN = "https://giscus.app";

export const GISCUS_SCRIPT_SRC = `${GISCUS_ORIGIN}/client.js`;

export const GISCUS_CONFIG = {
	repo: process.env.NEXT_PUBLIC_GISCUS_REPO,
	repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID,
	category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
	categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID
};
