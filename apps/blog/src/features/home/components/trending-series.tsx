import { cn } from "@dev-blog/ui";
import Link from "next/link";

import type { PostSummary } from "@/shared/types/post";
import type { Series } from "@/shared/types/series";

type TrendingSeriesProps = {
	series: Series<PostSummary>[];
};

export function TrendingSeries({ series }: TrendingSeriesProps) {
	if (series.length === 0) {
		return <p className="text-small-md text-text-secondary">아직 시리즈가 없습니다.</p>;
	}

	return (
		<ul className="space-y-3">
			{series.map((item) => (
				<li key={item.slug}>
					<Link
						href={`/series/${item.slug}`}
						className={cn(
							"group -my-1 flex items-center justify-between gap-3 py-1",
							"rounded-6 focus-visible:control-focus"
						)}
					>
						<span
							className={cn(
								"line-clamp-1 text-label-md text-text-primary",
								"transition-colors group-hover:text-accent-default"
							)}
						>
							{item.name}
						</span>
						<span className="shrink-0 text-caption-md text-text-tertiary tabular-nums">{item.posts.length}편</span>
					</Link>
				</li>
			))}
		</ul>
	);
}
