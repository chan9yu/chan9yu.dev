import { cn } from "@chan9yu/ui";
import { Calendar } from "lucide-react";
import Link from "next/link";

import { Thumbnail } from "@/shared/components/thumbnail";
import { formatDate } from "@/shared/lib/format/format-date";

type SeriesPostRowProps = {
	order: number;
	slug: string;
	title: string;
	description: string;
	date: string;
	thumbnail: string | null;
	isEager: boolean;
};

export function SeriesPostRow({ order, slug, title, description, date, thumbnail, isEager }: SeriesPostRowProps) {
	return (
		<li className="flex gap-4">
			<span
				aria-hidden
				className={cn(
					"mt-3 flex size-8 shrink-0 items-center justify-center rounded-full",
					"bg-bg-muted text-label-md text-text-secondary tabular-nums"
				)}
			>
				{order}
			</span>
			<Link
				href={`/posts/${slug}`}
				className={cn(
					"group grid flex-1 grid-post-row items-stretch gap-5 p-5",
					"rounded-16 border border-border-subtle bg-bg-default",
					"transition-colors hover:border-border-strong focus-visible:control-focus"
				)}
			>
				<Thumbnail
					src={thumbnail}
					sizes="(max-width: 1023px) 100vw, 260px"
					isEager={isEager}
					isRounded
					className="lg:aspect-auto lg:h-full"
				/>
				<div className="flex min-w-0 flex-col gap-1.5">
					<h2
						className={cn(
							"line-clamp-2 text-body-strong text-text-primary",
							"transition-colors group-hover:text-accent-default"
						)}
					>
						{title}
					</h2>
					<p className="line-clamp-2 text-small-md text-text-secondary">{description}</p>
					<time
						className="inline-flex items-center gap-1.5 pt-1 text-caption-md text-text-tertiary tabular-nums"
						dateTime={date}
					>
						<Calendar className="size-3.5" aria-hidden />
						{formatDate(date)}
					</time>
				</div>
			</Link>
		</li>
	);
}
