import { cn, tv } from "@dev-blog/ui";
import type { ComponentProps } from "react";

import { ICON_MAP } from "../constants/callout";

const calloutIcon = tv({
	base: "mt-1 size-4.5 shrink-0",
	variants: {
		variant: {
			info: "text-accent-default",
			tip: "text-success",
			warning: "text-warning",
			danger: "text-danger"
		}
	}
});

type CalloutProps = ComponentProps<"aside"> & {
	variant?: keyof typeof ICON_MAP;
	title?: string;
};

export function Callout({ variant = "info", title, children, className, ...rest }: CalloutProps) {
	const Icon = ICON_MAP[variant];
	return (
		<aside
			role="note"
			className={cn("my-6 flex gap-3 rounded-12 bg-bg-subtle p-4 text-text-primary", className)}
			{...rest}
		>
			<Icon className={calloutIcon({ variant })} aria-hidden />
			<div className="min-w-0 flex-1 space-y-1">
				{title && <p className="text-body-strong">{title}</p>}
				<div className="text-body-md">{children}</div>
			</div>
		</aside>
	);
}
