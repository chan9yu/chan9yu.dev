import * as z from "zod/mini";

import type { MdxModule } from "../../../shared/lib/content";
import { parseEntry } from "../../../shared/lib/content";

export interface ReadmeSearchEntry {
	title: string;
	to: string;
}

const readmeSchema = z.strictObject({
	headline: z.tuple([z.string(), z.string()])
});

const readmeEntry = parseEntry(
	import.meta.glob<MdxModule>("@contents/portfolio/readme/index.mdx", { eager: true }),
	readmeSchema
);

export const readme = {
	headline: readmeEntry.frontmatter.headline,
	Lead: readmeEntry.module.default
};

export const readmeSearchEntry: ReadmeSearchEntry = { title: "README.md", to: "/" };
