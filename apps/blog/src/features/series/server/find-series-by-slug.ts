import { cache } from "react";

import { getAllSeriesMeta } from "@/features/series/server/get-all-series-meta";
import { getSeriesDetail } from "@/features/series/utils/get-series-detail";
import type { PostSummary } from "@/shared/types/post";

export const findSeriesBySlug = cache((posts: PostSummary[], slug: string) =>
	getSeriesDetail(posts, slug, getAllSeriesMeta())
);
