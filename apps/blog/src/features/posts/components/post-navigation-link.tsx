import { cn } from "@chan9yu/ui";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

type PostNavigationLinkProps = {
	direction: "prev" | "next";
	post: { slug: string; title: string };
};

export function PostNavigationLink({ direction, post }: PostNavigationLinkProps) {
	const isNext = direction === "next";

	return (
		<Link
			href={`/posts/${post.slug}`}
			className={cn(
				"group flex flex-col gap-2 rounded-16 border border-border-subtle bg-bg-default p-4.5",
				"transition-colors hover:border-border-strong focus-visible:control-focus",
				isNext && "items-end text-right"
			)}
		>
			<span className="flex items-center gap-1.5 text-caption-md text-text-tertiary">
				{!isNext && <ArrowLeft className="size-3.5" aria-hidden />}
				{isNext ? "다음 글" : "이전 글"}
				{isNext && <ArrowRight className="size-3.5" aria-hidden />}
			</span>
			<span
				className={cn(
					"line-clamp-2 text-label-md text-balance break-keep text-text-primary",
					"transition-colors group-hover:text-accent-default"
				)}
			>
				{post.title}
			</span>
		</Link>
	);
}
