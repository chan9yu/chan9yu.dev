import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";

import { LINE_DELAY_MS } from "../constants/terminal-line";

type TerminalLineProps = ComponentProps<"div"> & {
	index: number;
	isAnimated: boolean;
};

export function TerminalLine({ index, isAnimated, className, ...props }: TerminalLineProps) {
	return (
		<div
			className={cn(
				className,
				isAnimated && "motion-safe:transition-opacity motion-safe:duration-0 motion-safe:starting:opacity-0"
			)}
			style={isAnimated ? { transitionDelay: `${index * LINE_DELAY_MS}ms` } : undefined}
			{...props}
		/>
	);
}
