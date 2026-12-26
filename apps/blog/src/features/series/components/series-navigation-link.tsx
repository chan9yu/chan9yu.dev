import { cn } from "@chan9yu/ui";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

type SeriesNavigationLinkProps = {
	direction: "prev" | "next";
	post: {
		slug: string;
		title: string;
	} | null;
};

export function SeriesNavigationLink({ direction, post }: SeriesNavigationLinkProps) {
	const isNext = direction === "next";

	if (!post) {
		return (
			<div
				className={cn(
					"flex flex-1 flex-col gap-1 rounded-12 border border-border-subtle bg-bg-default p-3",
					isNext && "items-end text-right"
				)}
			>
				<span className="flex items-center gap-1 text-caption-md text-text-tertiary">
					{!isNext && <ArrowLeft className="size-3" aria-hidden />}
					{isNext ? "다음 글" : "이전 글"}
					{isNext && <ArrowRight className="size-3" aria-hidden />}
				</span>
				<span className="text-small-md text-text-secondary">{isNext ? "마지막 글입니다" : "첫 번째 글입니다"}</span>
			</div>
		);
	}

	return (
		<Link
			href={`/posts/${post.slug}`}
			className={cn(
				"group flex flex-1 flex-col gap-1 rounded-12 border border-border-subtle bg-bg-default p-3",
				isNext && "items-end text-right",
				"transition-colors hover:border-border-strong focus-visible:control-focus"
			)}
		>
			<span className="flex items-center gap-1 text-caption-md text-text-tertiary">
				{!isNext && <ArrowLeft className="size-3" aria-hidden />}
				{isNext ? "다음 글" : "이전 글"}
				{isNext && <ArrowRight className="size-3" aria-hidden />}
			</span>
			<span
				className={cn(
					"line-clamp-1 text-label-md text-text-primary",
					"transition-colors group-hover:text-accent-default"
				)}
			>
				{post.title}
			</span>
		</Link>
	);
}
