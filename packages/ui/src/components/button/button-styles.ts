import { cn } from "../../utils/cn";

const BUTTON_CLASSES = {
	base: [
		"inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap",
		"cursor-pointer transition-colors active:opacity-70",
		"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
		"disabled:pointer-events-none disabled:opacity-35"
	],
	kind: {
		filled: "bg-accent-default text-accent-foreground hover:bg-accent-hover active:bg-accent-default",
		tinted: "bg-accent-subtle text-accent-default hover:bg-accent-subtle-hover active:bg-accent-subtle",
		gray: "bg-bg-muted text-text-primary hover:bg-border-default active:bg-bg-muted",
		plain: "bg-transparent text-accent-default hover:bg-accent-subtle active:bg-transparent"
	},
	size: {
		lg: "h-12.5 px-6 text-label-lg",
		md: "h-10 px-4.5 text-label-md",
		sm: "h-8 px-3.5 text-caption-md"
	}
};

export type ButtonKind = keyof typeof BUTTON_CLASSES.kind;
export type ButtonSize = keyof typeof BUTTON_CLASSES.size;

type ButtonStyleOptions = {
	kind?: ButtonKind;
	size?: ButtonSize;
	className?: string;
};

export function buttonStyles({ kind = "filled", size = "lg", className }: ButtonStyleOptions = {}) {
	return cn(BUTTON_CLASSES.base, BUTTON_CLASSES.kind[kind], BUTTON_CLASSES.size[size], className);
}
