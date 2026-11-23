import { cn } from "@dev-blog/ui";
import type { ReactNode } from "react";

type TagProps = {
	tone: "accent" | "gray";
	children: ReactNode;
};

export function Tag({ tone, children }: TagProps) {
	return (
		<span
			className={cn(
				"rounded-6 text-caption-md inline-flex items-center px-2 py-0.5 whitespace-nowrap",
				tone === "accent" ? "bg-accent-subtle text-accent-default" : "bg-bg-muted text-text-secondary"
			)}
		>
			{children}
		</span>
	);
}
