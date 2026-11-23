import { cn } from "@dev-blog/ui";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { usePresentation } from "../../lib/presentation";

type PropertyListProps = {
	children: ReactNode;
};

export function PropertyList({ children }: PropertyListProps) {
	return <dl className="flex flex-col pt-3.5">{children}</dl>;
}

type PropertyProps = {
	icon: LucideIcon;
	name: string;
	children: ReactNode;
};

export function Property({ icon: Icon, name, children }: PropertyProps) {
	const presentation = usePresentation();

	return (
		<div className="flex items-start gap-2">
			<dt
				className={cn(
					"text-small-md text-text-tertiary flex shrink-0 items-center gap-2",
					presentation === "screen" ? "w-24" : "w-37"
				)}
			>
				<Icon aria-hidden className="shrink-0" size={16} nonScalingStroke strokeWidth={1.6} />
				{name}
			</dt>
			<dd className="text-small-md text-text-primary flex min-w-0 flex-1 flex-wrap items-center gap-1.5 py-1.25">
				{children}
			</dd>
		</div>
	);
}
