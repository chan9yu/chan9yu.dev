import { cn } from "@dev-blog/ui";
import type { PropsWithChildren } from "react";

type TagProps = PropsWithChildren<{
	tone: "accent" | "gray";
}>;

export function Tag({ tone, children }: TagProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-6 px-2 py-0.5 text-caption-md whitespace-nowrap",
				tone === "accent" ? "bg-accent-subtle text-accent-default" : "bg-bg-muted text-text-secondary"
			)}
		>
			{children}
		</span>
	);
}
