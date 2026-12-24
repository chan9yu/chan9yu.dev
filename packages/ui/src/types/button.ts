import type { ComponentProps, ReactNode } from "react";

import type { LinkComponent, LinkProps } from "./link-props";

export type ButtonKind = "filled" | "tinted" | "gray" | "plain";

export type ButtonSize = "lg" | "md" | "sm";

export type ButtonOwnProps = {
	kind?: ButtonKind;
	size?: ButtonSize;
	leadingIcon?: ReactNode;
};

export type ButtonActionProps = Omit<ComponentProps<"button">, "className"> & {
	as?: never;
	isLoading?: boolean;
};

type LinkRestrictions = {
	isLoading?: never;
	disabled?: never;
};

export type ButtonAnchorProps<As extends LinkComponent> = LinkProps<As, ButtonOwnProps & LinkRestrictions> &
	LinkRestrictions;
