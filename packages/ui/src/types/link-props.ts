import type { ComponentPropsWithRef, ElementType } from "react";

export type LinkComponent = Exclude<ElementType, string>;

export type LinkProps<As extends LinkComponent, OwnProps> =
	| ({ as: "a"; href: string } & Omit<ComponentPropsWithRef<"a">, keyof OwnProps | "className">)
	| ({ as: As } & Omit<ComponentPropsWithRef<As>, keyof OwnProps | "as" | "className">);
