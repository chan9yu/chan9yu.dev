import type { ElementType, ReactNode } from "react";

import type { LinkComponent, LinkProps } from "../../types/link-props";
import type { TagOwnProps } from "../../types/tag";
import { tv } from "../../utils/cn";

const tag = tv({
	base: "inline-flex h-6 max-w-40 min-w-0 items-center gap-1.5 rounded-6 px-2 text-caption-md",
	variants: {
		tone: {
			accent: "bg-accent-subtle text-accent-default",
			gray: "bg-bg-muted text-text-secondary"
		},
		isInteractive: {
			true: ["transition-colors hover:bg-accent-subtle-hover", "hover:text-accent-default focus-visible:control-focus"]
		}
	},
	defaultVariants: {
		tone: "gray"
	}
});

export type TagProps<As extends LinkComponent = never> = TagOwnProps &
	({ as?: never; children: ReactNode } | LinkProps<As, TagOwnProps>);

export function Tag<As extends LinkComponent = never>({ as, tone, ...props }: TagProps<As>) {
	const Component: ElementType = as ?? "span";
	const className = tag({ tone, isInteractive: as !== undefined });

	return <Component {...props} className={className} />;
}
