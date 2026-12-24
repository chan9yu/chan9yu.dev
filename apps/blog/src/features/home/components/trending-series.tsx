import { cn } from "@chan9yu/ui";
import { ChevronRight } from "lucide-react";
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
							"group relative -my-1 flex items-center justify-between gap-3 py-1",
							"rounded-6 focus-visible:control-focus"
						)}
					>
						<ChevronRight
							aria-hidden
							className={cn(
								"absolute top-1/2 left-0 size-3.5 -translate-y-1/2 text-accent-default",
								"opacity-0 transition duration-base motion-safe:-translate-x-1.5",
								"motion-safe:group-hover:translate-x-0 motion-safe:group-hover:opacity-100"
							)}
						/>
						<span
							className={cn(
								"min-w-0 flex-1 pr-5",
								"transition-transform duration-base motion-safe:group-hover:translate-x-5"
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
						</span>
						<span className="shrink-0 text-caption-md text-text-tertiary tabular-nums">{item.posts.length}편</span>
					</Link>
				</li>
			))}
		</ul>
	);
}
