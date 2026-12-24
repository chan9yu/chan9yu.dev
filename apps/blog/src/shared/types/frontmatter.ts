import { z } from "zod";

import { SLUG_MAX_LENGTH, SLUG_PATTERN } from "../lib/slug.ts";

const PostDateSchema = z.union([z.iso.date(), z.iso.datetime({ offset: true, local: true })]);
const PostTagsSchema = z
	.array(z.string())
	.refine((tags) => new Set(tags).size === tags.length, "태그가 중복됩니다")
	.default([]);

export const PostFrontmatterSchema = z
	.object({
		title: z.string().min(1),
		description: z.string().min(1),
		slug: z.string().max(SLUG_MAX_LENGTH).regex(SLUG_PATTERN, "slug는 영문 소문자와 숫자, 하이픈만 허용"),
		date: PostDateSchema,
		updated: PostDateSchema.optional(),
		private: z.boolean().default(false),
		tags: PostTagsSchema,
		thumbnail: z.string().nullable().default(null),
		series: z.string().nullable().default(null),
		seriesOrder: z.int().positive().nullable().default(null)
	})
	.refine(
		(data) => {
			const hasSeries = data.series !== null;
			const hasOrder = data.seriesOrder !== null;
			return hasSeries === hasOrder;
		},
		{
			error: "series와 seriesOrder는 함께 설정되거나 함께 null이어야 합니다"
		}
	);

export type PostFrontmatter = z.infer<typeof PostFrontmatterSchema>;

export const ExternalPostSchema = z.object({
	slug: z.string().regex(SLUG_PATTERN, "slug는 영문 소문자와 숫자, 하이픈만 허용"),
	url: z.httpUrl(),
	title: z.string().min(1),
	description: z.string().min(1),
	thumbnail: z.httpUrl().nullable(),
	date: PostDateSchema,
	tags: PostTagsSchema
});

export type ExternalPost = z.infer<typeof ExternalPostSchema>;
