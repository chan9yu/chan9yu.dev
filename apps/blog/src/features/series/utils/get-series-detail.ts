import type { SeriesMembership } from "@/shared/types/series";

import type { SeriesMeta } from "../types/series-meta";
import { getAllSeries } from "./get-all-series";

export function getSeriesDetail<TPost extends SeriesMembership>(
	posts: TPost[],
	slug: string,
	metaBySlug?: Map<string, SeriesMeta>
) {
	return getAllSeries(posts, metaBySlug).find((series) => series.slug === slug) ?? null;
}
