import type { PropsWithChildren } from "react";

import { tv } from "../../utils/cn";

const badge = tv({
	base: "inline-flex h-6 items-center rounded-6 px-2 font-mono text-mono-sm",
	variants: {
		tone: {
			accent: "bg-accent-subtle text-accent-default",
			gray: "bg-bg-muted text-text-secondary"
		}
	},
	defaultVariants: {
		tone: "gray"
	}
});

export type BadgeProps = PropsWithChildren<{
	tone?: "accent" | "gray";
}>;

export function Badge({ children, tone }: BadgeProps) {
	return <span className={badge({ tone })}>{children}</span>;
}
