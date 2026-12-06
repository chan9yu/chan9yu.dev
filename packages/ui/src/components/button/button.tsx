import type { ComponentProps, ElementType, MouseEvent, ReactNode } from "react";
import type { VariantProps } from "tailwind-variants";

import type { LinkComponent, LinkProps } from "../../types/link-props";
import { tv } from "../../utils/cn";
import { Spinner } from "../spinner/spinner";

const button = tv({
	slots: {
		root: [
			"inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap",
			"cursor-pointer transition-colors focus-visible:control-focus active:opacity-70",
			"disabled:pointer-events-none disabled:opacity-35",
			"aria-disabled:pointer-events-none aria-disabled:opacity-35"
		],
		icon: "inline-flex shrink-0 *:size-full"
	},
	variants: {
		kind: {
			filled: { root: "bg-accent-default text-accent-foreground hover:bg-accent-hover active:bg-accent-default" },
			tinted: { root: "bg-accent-subtle text-accent-default hover:bg-accent-subtle-hover active:bg-accent-subtle" },
			gray: { root: "bg-bg-muted text-text-primary hover:bg-border-default active:bg-bg-muted" },
			plain: { root: "bg-transparent text-accent-default hover:bg-accent-subtle active:bg-transparent" }
		},
		size: {
			lg: { root: "h-12.5 gap-2 px-6 text-label-lg", icon: "size-4.5" },
			md: { root: "h-10 gap-1.5 px-4.5 text-label-md", icon: "size-4" },
			sm: { root: "h-8 gap-1.5 px-3.5 text-caption-md", icon: "size-4" }
		}
	},
	defaultVariants: { kind: "filled", size: "lg" }
});

export type ButtonKind = NonNullable<VariantProps<typeof button>["kind"]>;
export type ButtonSize = NonNullable<VariantProps<typeof button>["size"]>;

type ButtonOwnProps = { kind?: ButtonKind; size?: ButtonSize; leadingIcon?: ReactNode };
type ActionProps = Omit<ComponentProps<"button">, "className"> & { as?: never; loading?: boolean };
type LinkRestrictions = { loading?: never; disabled?: never };
type ButtonAnchorProps<As extends LinkComponent> = LinkProps<As, ButtonOwnProps & LinkRestrictions> & LinkRestrictions;

export type ButtonProps<As extends LinkComponent = never> = ButtonOwnProps & (ActionProps | ButtonAnchorProps<As>);

export function Button<As extends LinkComponent = never>({
	kind = "filled",
	size = "lg",
	leadingIcon,
	children,
	as,
	loading,
	disabled,
	...props
}: ButtonProps<As>) {
	const { root, icon } = button({ kind, size });
	const Component: ElementType = as ?? "button";

	const handleLoadingClick = (event: MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();
		event.stopPropagation();
	};

	const actionProps =
		as === undefined
			? {
					type: props.type ?? "button",
					disabled,
					"aria-disabled": loading || props["aria-disabled"],
					"aria-busy": loading || props["aria-busy"],
					onClickCapture: loading ? handleLoadingClick : props.onClickCapture,
					"data-kind": kind,
					"data-size": size
				}
			: undefined;

	return (
		<Component {...props} {...actionProps} data-slot={as === undefined ? "button" : "button-link"} className={root()}>
			{loading ? (
				<Spinner inheritColor />
			) : (
				leadingIcon && (
					<span aria-hidden className={icon()}>
						{leadingIcon}
					</span>
				)
			)}
			{children}
		</Component>
	);
}
