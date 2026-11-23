import * as z from "zod/mini";

import { yearMonthSchema } from "./career";
import type { MdxModule } from "./content";
import { parseEntry } from "./content";

const profileSchema = z.object({
	name: z.string(),
	company: z.string(),
	joined: yearMonthSchema,
	position: z.string(),
	scope: z.string(),
	skills: z.array(z.string()),
	mainSkills: z.array(z.string()),
	email: z.email(),
	blog: z.object({ label: z.string(), href: z.string() })
});

const fields = parseEntry(
	import.meta.glob<MdxModule>("@contents/portfolio/profile/index.mdx", { eager: true }),
	profileSchema
).frontmatter;

export const profile = {
	...fields,
	role: `${fields.company} ${fields.position}`
};
