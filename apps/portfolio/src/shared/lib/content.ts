import type { MDXContent } from "mdx/types";
import * as z from "zod/mini";

if (import.meta.env.DEV || import.meta.env.SSR) {
	z.config(z.locales.en());
}

export interface MdxModule {
	default: MDXContent;
	frontmatter: unknown;
}

export interface ContentEntry<Frontmatter, Module extends MdxModule> {
	slug: string;
	frontmatter: Frontmatter;
	module: Module;
}

function toSlug(path: string) {
	const slug = path.split("/").at(-2);
	if (slug === undefined) {
		throw new Error(`${path}에 폴더 이름이 없다. 내용은 <폴더>/index.mdx로 둔다`);
	}

	return slug;
}

export function parseEntries<Schema extends z.ZodMiniType, Module extends MdxModule>(
	modules: Record<string, Module>,
	schema: Schema
): ContentEntry<z.output<Schema>, Module>[] {
	return Object.entries(modules).map(([path, module]) => {
		const result = schema.safeParse(module.frontmatter);
		if (!result.success) {
			throw new Error(`${path}의 frontmatter가 스키마와 맞지 않는다\n${z.prettifyError(result.error)}`);
		}

		return {
			slug: toSlug(path),
			frontmatter: result.data,
			module
		};
	});
}

export function parseEntry<Schema extends z.ZodMiniType, Module extends MdxModule>(
	modules: Record<string, Module>,
	schema: Schema
) {
	const [entry, ...rest] = parseEntries(modules, schema);
	if (entry === undefined || rest.length > 0) {
		throw new Error(`MDX 파일 하나를 읽어야 하는데 ${Object.keys(modules).length}개를 찾았다`);
	}

	return entry;
}

export function sortByOrder<Entry extends { slug: string; frontmatter: { order: number } }>(entries: readonly Entry[]) {
	const slugByOrder = new Map<number, string>();
	for (const { slug, frontmatter } of entries) {
		const existingSlug = slugByOrder.get(frontmatter.order);
		if (existingSlug !== undefined) {
			throw new Error(`${existingSlug}와 ${slug}의 order가 ${frontmatter.order}로 같다`);
		}
		slugByOrder.set(frontmatter.order, slug);
	}

	return entries.toSorted((a, b) => a.frontmatter.order - b.frontmatter.order);
}
