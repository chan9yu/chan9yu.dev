import { cn } from "../../utils/cn";

const BUTTON_BASE_CLASS =
	"inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring active:opacity-70 disabled:pointer-events-none disabled:opacity-35";

const BUTTON_KIND_CLASS = {
	filled: "bg-accent-default text-accent-foreground hover:bg-accent-hover active:bg-accent-default",
	tinted: "bg-accent-subtle text-accent-default hover:bg-accent-subtle-hover active:bg-accent-subtle",
	gray: "bg-bg-muted text-text-primary hover:bg-border-default active:bg-bg-muted",
	plain: "bg-transparent text-accent-default hover:bg-accent-subtle active:bg-transparent"
} as const;

const BUTTON_SIZE_CLASS = {
	lg: "h-12.5 px-6 text-label-lg",
	md: "h-10 px-4.5 text-label-md",
	sm: "h-8 px-3.5 text-caption-md"
} as const;

export type ButtonKind = keyof typeof BUTTON_KIND_CLASS;
export type ButtonSize = keyof typeof BUTTON_SIZE_CLASS;

type ButtonStyleOptions = {
	kind?: ButtonKind;
	size?: ButtonSize;
	className?: string;
};

export function buttonStyles({ kind = "filled", size = "lg", className }: ButtonStyleOptions = {}) {
	return cn(BUTTON_BASE_CLASS, BUTTON_KIND_CLASS[kind], BUTTON_SIZE_CLASS[size], className);
}
