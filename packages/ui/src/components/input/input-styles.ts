import { cn } from "../../utils/cn";
import { buttonStyles } from "../button/button-styles";

const INPUT_CLASS = {
	root: "flex w-full flex-col gap-1.5",
	control: "bg-transparent text-text-primary caret-accent-default outline-none",
	outline: [
		"pointer-events-none absolute inset-0 border border-border-control transition-colors",
		"peer-focus:border-1.5 peer-focus:border-accent-default",
		"peer-aria-invalid:border-1.5 peer-aria-invalid:border-danger"
	],
	error: "text-caption-md text-danger"
};

const PILL_CLASS = {
	field: "relative flex items-center rounded-full bg-bg-default",
	icon: "flex shrink-0 text-text-tertiary",
	control: "peer h-full min-w-0 flex-1 placeholder:text-text-tertiary",
	outline: "rounded-full",
	shortcut: [
		"inline-flex shrink-0 items-center rounded-6 border border-border-default px-1.5",
		"font-sans text-key-md text-text-tertiary"
	],
	size: {
		lg: {
			field: "h-12 gap-2 pr-2 pl-5",
			text: "text-small-md",
			icon: "size-4.5 *:size-4.5",
			shortcut: "h-5.5",
			submit: "size-8 px-0 *:size-4",
			error: "pl-5"
		},
		md: {
			field: "h-10 gap-2 pr-1.5 pl-4",
			text: "text-small-md",
			icon: "size-4.5 *:size-4.5",
			shortcut: "h-5.5",
			submit: "size-7 px-0 *:size-3.5",
			error: "pl-4"
		},
		sm: {
			field: "h-8 gap-1.5 pr-1.5 pl-3",
			text: "text-caption-md",
			icon: "size-3.75 *:size-3.75",
			shortcut: "h-5",
			submit: "size-5.5 px-0 *:size-3",
			error: "pl-3"
		}
	}
};

const INSET_CLASS = {
	field: "relative flex h-14.5 cursor-text flex-col justify-center gap-px rounded-16 bg-bg-default px-4",
	control: "peer order-last h-6 w-full text-small-md",
	label: [
		"pointer-events-none order-first truncate text-key-md text-text-secondary",
		"peer-placeholder-shown:absolute peer-placeholder-shown:inset-x-4 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2",
		"peer-placeholder-shown:text-small-md peer-placeholder-shown:text-text-tertiary",
		"peer-focus:static peer-focus:translate-y-0 peer-focus:text-key-md peer-focus:text-accent-default",
		"peer-aria-invalid:text-danger"
	],
	outline: "rounded-16",
	error: "pl-4"
};

export type InputSize = keyof typeof PILL_CLASS.size;

export function pillInputStyles(size: InputSize, className?: string) {
	const sizeClass = PILL_CLASS.size[size];

	return {
		root: cn(INPUT_CLASS.root, className),
		field: cn(PILL_CLASS.field, sizeClass.field),
		icon: cn(PILL_CLASS.icon, sizeClass.icon),
		control: cn(PILL_CLASS.control, INPUT_CLASS.control, sizeClass.text),
		outline: cn(INPUT_CLASS.outline, PILL_CLASS.outline),
		shortcut: cn(PILL_CLASS.shortcut, sizeClass.shortcut),
		submit: buttonStyles({ kind: "filled", className: sizeClass.submit }),
		error: cn(INPUT_CLASS.error, sizeClass.error)
	};
}

export function insetInputStyles(className?: string) {
	return {
		root: cn(INPUT_CLASS.root, className),
		field: INSET_CLASS.field,
		control: cn(INSET_CLASS.control, INPUT_CLASS.control),
		label: cn(INSET_CLASS.label),
		outline: cn(INPUT_CLASS.outline, INSET_CLASS.outline),
		error: cn(INPUT_CLASS.error, INSET_CLASS.error)
	};
}
