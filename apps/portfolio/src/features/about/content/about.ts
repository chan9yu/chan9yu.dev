import * as z from "zod/mini";

import type { MdxModule } from "../../../shared/lib/content";
import { parseEntry } from "../../../shared/lib/content";

const milestoneSchema = z.strictObject({
	period: z.string(),
	name: z.string(),
	detail: z.string()
});

const aboutSchema = z.strictObject({
	timeline: z.array(z.strictObject({ title: z.string(), items: z.array(milestoneSchema) }))
});

export type Milestone = z.output<typeof milestoneSchema>;

const aboutEntry = parseEntry(
	import.meta.glob<MdxModule>("@contents/portfolio/about/index.mdx", { eager: true }),
	aboutSchema
);

export const about = {
	timeline: aboutEntry.frontmatter.timeline,
	WorkingStyle: aboutEntry.module.default
};
