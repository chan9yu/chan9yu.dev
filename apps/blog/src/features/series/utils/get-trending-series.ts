import type { DatedPost, SeriesMembership } from "@/shared/types/series";

import { getAllSeries } from "./get-all-series";
import { getSeriesStats } from "./get-series-stats";

const DEFAULT_LIMIT = 3;

export function getTrendingSeries<TPost extends SeriesMembership & DatedPost>(posts: TPost[], limit = DEFAULT_LIMIT) {
	return getAllSeries(posts)
		.map((series) => ({ series, lastUpdated: getSeriesStats(series).lastUpdated ?? "" }))
		.sort((a, b) => {
			const countDiff = b.series.posts.length - a.series.posts.length;
			if (countDiff !== 0) return countDiff;
			return b.lastUpdated.localeCompare(a.lastUpdated);
		})
		.slice(0, limit)
		.map(({ series }) => series);
}
