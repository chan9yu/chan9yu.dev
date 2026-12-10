import { Badge } from "@dev-blog/ui";
import { cn } from "@dev-blog/ui";
import { ArrowRight, Layers } from "lucide-react";
import Link from "next/link";

import { stripSeriesPrefix } from "../utils/strip-series-prefix";

const PREVIEW_COUNT = 3;

type SeriesCardPost = {
	slug: string;
	title: string;
	readingTimeMinutes: number;
};

type SeriesCardProps = {
	name: string;
	slug: string;
	description: string | null;
	posts: SeriesCardPost[];
};

export function SeriesCard({ name, slug, description, posts }: SeriesCardProps) {
	const preview = posts.slice(0, PREVIEW_COUNT);
	const moreLabel = posts.length > preview.length ? `전체 ${posts.length}편 보기` : "시리즈 페이지로";

	return (
		<section
			className={cn(
				"row-span-3 grid grid-rows-subgrid overflow-hidden",
				"rounded-16 border border-border-subtle bg-bg-default",
				"transition-colors hover:border-border-strong"
			)}
		>
			<div className="flex flex-col gap-2.5 px-5.5 pt-5.5 pb-4">
				<div className="flex items-center justify-between">
					<span
						aria-hidden
						className="flex size-9 items-center justify-center rounded-8 bg-accent-default text-accent-foreground"
					>
						<Layers className="size-4.5" />
					</span>
					<Badge tone="accent">{posts.length}편</Badge>
				</div>
				<h2 className="line-clamp-2 text-h3-sm text-text-primary">
					<Link
						href={`/series/${slug}`}
						className="transition-colors hover:text-accent-default focus-visible:control-focus-inset"
					>
						{name}
					</Link>
				</h2>
				{description && <p className="line-clamp-3 text-small-md text-text-secondary">{description}</p>}
			</div>

			<ol className="border-t border-border-subtle px-5.5">
				{preview.map((post, index) => (
					<li key={post.slug} className="border-border-subtle not-last:border-b">
						<Link
							href={`/posts/${post.slug}`}
							className={cn(
								"group grid min-h-11 grid-series-preview",
								"items-baseline gap-3 py-2.75 focus-visible:control-focus-inset"
							)}
						>
							<span aria-hidden className="text-right text-mono-sm text-text-tertiary tabular-nums">
								{index + 1}
							</span>
							<span
								className={cn(
									"truncate text-small-md text-text-secondary",
									"transition-colors group-hover:text-accent-default"
								)}
							>
								{stripSeriesPrefix(post.title, name)}
							</span>
							<span className="text-caption-md whitespace-nowrap text-text-tertiary tabular-nums">
								{post.readingTimeMinutes}분
							</span>
						</Link>
					</li>
				))}
			</ol>

			<Link
				href={`/series/${slug}`}
				className={cn(
					"flex h-12 items-center justify-between gap-2.5 self-end px-5.5",
					"bg-bg-subtle text-caption-md text-text-secondary",
					"transition-colors hover:text-accent-default focus-visible:control-focus-inset"
				)}
			>
				<span>{moreLabel}</span>
				<ArrowRight className="size-3.5" aria-hidden />
			</Link>
		</section>
	);
}
