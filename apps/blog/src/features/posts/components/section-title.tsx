import { cn } from "@dev-blog/ui";
import type { PropsWithChildren, ReactNode } from "react";

type SectionTitleProps = PropsWithChildren<{
	id?: string;
	as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
	action?: ReactNode;
	size?: "md" | "sm";
}>;

export function SectionTitle({ as: Heading = "h2", id, children, action, size = "md" }: SectionTitleProps) {
	return (
		<div className="flex items-center justify-between gap-4">
			<Heading
				id={id}
				className={cn("flex items-center gap-3 text-text-primary", size === "md" ? "text-h3-sm" : "text-body-strong")}
			>
				<span
					aria-hidden
					className={cn("w-accent-bar shrink-0 rounded-xs bg-accent-default", size === "md" ? "h-5" : "h-4.5")}
				/>
				{children}
			</Heading>
			{action}
		</div>
	);
}
