import { Lightbulb } from "lucide-react";
import type { ReactNode } from "react";

type CalloutProps = {
	children: ReactNode;
};

export function Callout({ children }: CalloutProps) {
	return (
		<div className="flex gap-3 rounded-12 bg-bg-subtle py-4 pr-5 pl-4">
			<span className="flex h-7 w-6 shrink-0 items-center justify-center">
				<Lightbulb aria-hidden className="text-accent-default" size={18} nonScalingStroke strokeWidth={1.6} />
			</span>
			<div className="min-w-0 flex-1 text-body-md text-text-primary">{children}</div>
		</div>
	);
}
