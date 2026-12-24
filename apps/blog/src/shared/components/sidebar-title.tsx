import type { ReactNode } from "react";

type SidebarTitleProps = { id?: string; children: ReactNode; as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" };

export function SidebarTitle({ as: Heading = "h2", id, children }: SidebarTitleProps) {
	return (
		<Heading id={id} className="flex items-center gap-2 text-caption-md text-text-primary">
			<span aria-hidden className="size-1.25 shrink-0 rounded-full bg-accent-default" />
			{children}
		</Heading>
	);
}
