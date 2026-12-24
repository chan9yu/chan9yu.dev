import { Badge, cn } from "@dev-blog/ui";
import { Layers, List } from "lucide-react";
import Link from "next/link";

import type { PostSummary } from "@/shared/types/post";
import type { Series } from "@/shared/types/series";

import { getAdjacentInSeries } from "../utils/get-adjacent-in-series";
import { stripSeriesPrefix } from "../utils/strip-series-prefix";
import { SeriesNavigationLink } from "./series-navigation-link";

type SeriesNavigationProps = {
	series: Series<PostSummary>;
	currentSlug: string;
};

export function SeriesNavigation({ series, currentSlug }: SeriesNavigationProps) {
	const { prev, next, order, total } = getAdjacentInSeries(series, currentSlug);

	if (order === null) {
		return null;
	}

	return (
		<aside aria-label="시리즈 안내" className="flex flex-col gap-4 rounded-16 bg-bg-subtle p-6">
			<div className="flex items-center justify-between gap-3">
				<div className="flex items-center gap-3">
					<span
						aria-hidden
						className={cn(
							"flex size-9 shrink-0 items-center justify-center",
							"rounded-8 bg-accent-default text-accent-foreground"
						)}
					>
						<Layers className="size-4.5" />
					</span>
					<div className="flex flex-col">
						<span className="text-caption-md text-text-secondary">시리즈</span>
						<Link
							href={`/series/${series.slug}`}
							className={cn(
								"text-body-strong text-text-primary",
								"transition-colors hover:text-accent-default focus-visible:control-focus"
							)}
						>
							{series.name}
						</Link>
					</div>
				</div>
				<Badge tone="accent">
					{order} / {total}
				</Badge>
			</div>

			<div className="flex gap-3">
				<SeriesNavigationLink
					direction="prev"
					post={prev && { slug: prev.slug, title: stripSeriesPrefix(prev.title, series.name) }}
				/>
				<SeriesNavigationLink
					direction="next"
					post={next && { slug: next.slug, title: stripSeriesPrefix(next.title, series.name) }}
				/>
			</div>

			<Link
				href={`/series/${series.slug}`}
				className={cn(
					"flex items-center justify-center gap-2 py-2.5",
					"rounded-12 border border-border-subtle bg-bg-default",
					"text-label-md text-text-secondary",
					"transition-colors hover:border-border-strong hover:text-text-primary focus-visible:control-focus"
				)}
			>
				<List className="size-4" aria-hidden />
				시리즈 전체 보기
			</Link>
		</aside>
	);
}
