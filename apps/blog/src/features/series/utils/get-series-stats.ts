import type { DatedPost, Series } from "@/shared/types/series";

export function getSeriesStats(series: Series<DatedPost>) {
	const dates = series.posts.map((post) => post.date).sort();
	return {
		total: dates.length,
		firstPublished: dates[0] ?? null,
		lastUpdated: dates.at(-1) ?? null
	};
}
