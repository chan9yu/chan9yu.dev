import { cn } from "@dev-blog/ui";
import type { LucideIcon } from "lucide-react";
import type { PropsWithChildren } from "react";

import { usePresentation } from "../../hooks/use-presentation";

type PropertyProps = PropsWithChildren<{
	icon: LucideIcon;
	name: string;
}>;

export function Property({ icon: Icon, name, children }: PropertyProps) {
	const presentation = usePresentation();

	return (
		<div className="flex items-start gap-2">
			<dt
				className={cn(
					"flex shrink-0 items-center gap-2 text-small-md text-text-tertiary",
					presentation === "screen" ? "w-24" : "w-37"
				)}
			>
				<Icon aria-hidden className="shrink-0" size={16} nonScalingStroke strokeWidth={1.6} />
				{name}
			</dt>
			<dd className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 py-1.25 text-small-md text-text-primary">
				{children}
			</dd>
		</div>
	);
}
