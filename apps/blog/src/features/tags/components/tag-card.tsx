import { cn } from "@chan9yu/ui";
import { ChevronRight, Hash } from "lucide-react";
import Link from "next/link";

import { formatLocalizedSlug } from "@/shared/lib/format/format-localized-slug";

type TagCardProps = {
	tag: string;
	slug: string;
	count: number;
};

export function TagCard({ tag, slug, count }: TagCardProps) {
	return (
		<Link
			href={`/tags/${encodeURIComponent(slug)}`}
			className={cn(
				"group flex min-h-21 flex-col gap-1.5 p-4",
				"rounded-16 border border-border-subtle bg-bg-default",
				"transition-colors hover:border-border-strong focus-visible:control-focus"
			)}
		>
			<span className="flex items-center gap-2">
				<Hash className="size-3.5 shrink-0 text-accent-default" aria-hidden />
				<span
					className={cn(
						"min-w-0 truncate text-label-md text-text-primary",
						"transition-colors group-hover:text-accent-default"
					)}
				>
					{formatLocalizedSlug(tag)}
				</span>
				<ChevronRight
					className={cn(
						"ml-auto size-3.5 shrink-0 text-text-tertiary",
						"transition-transform motion-safe:group-hover:translate-x-1"
					)}
					aria-hidden
				/>
			</span>
			<span className="text-caption-md text-text-tertiary tabular-nums">{count}개의 글</span>
		</Link>
	);
}
