import { readdirSync } from "node:fs";
import { join } from "node:path";

import { readMdxFile } from "@dev-blog/mdx/node";

import { type SeriesMeta, SeriesMetaSchema } from "../types/series-meta";

const SERIES_DIR = join(process.cwd(), "..", "..", "contents", "blog", "series");

export function getAllSeriesMeta() {
	const files = readdirSync(SERIES_DIR, { withFileTypes: true })
		.filter((dirent) => dirent.isFile() && dirent.name.endsWith(".md"))
		.map((dirent) => dirent.name);

	const metaBySlug = new Map<string, SeriesMeta>();

	for (const fileName of files) {
		const slug = fileName.replace(/\.md$/, "");
		const { frontmatter } = readMdxFile(join(SERIES_DIR, fileName), SeriesMetaSchema);

		metaBySlug.set(slug, frontmatter);
	}

	return metaBySlug;
}
