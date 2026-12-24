import * as z from "zod/v4/core";

export function parseFrontmatter<Schema extends z.$ZodType>(
	schema: Schema,
	data: unknown,
	source: string
): z.output<Schema> {
	const result = z.safeParse(schema, data);
	if (!result.success) {
		throw new Error(`${source}의 frontmatter가 스키마와 맞지 않는다\n${z.prettifyError(result.error)}`);
	}

	return result.data;
}
