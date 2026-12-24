import { readdirSync, readFileSync } from "node:fs";

import { VFile } from "vfile";
import { matter } from "vfile-matter";
import type * as z from "zod/v4/core";

import { parseFrontmatter } from "./frontmatter.ts";

export function listSlugs(dir: string) {
	return readdirSync(dir, { withFileTypes: true })
		.filter((entry) => entry.isDirectory() && !entry.name.startsWith("@"))
		.map((entry) => entry.name);
}

export function readMdxFile<Schema extends z.$ZodType>(filePath: string, schema: Schema) {
	const { data, body } = splitFrontmatter(filePath);

	return {
		frontmatter: parseFrontmatter(schema, data, filePath),
		body
	};
}

export function readFrontmatter(filePath: string) {
	return splitFrontmatter(filePath).data;
}

function splitFrontmatter(filePath: string) {
	const file = new VFile(readFileSync(filePath, "utf-8"));
	matter(file, { strip: true });

	return {
		data: file.data.matter,
		body: String(file)
	};
}
