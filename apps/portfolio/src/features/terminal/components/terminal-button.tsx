import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";

type TerminalButtonProps = Omit<ComponentProps<"button">, "type" | "className">;

export function TerminalButton(props: TerminalButtonProps) {
	return (
		<button
			type="button"
			className={cn(
				"h-7 cursor-pointer touch-manipulation px-2.5 disabled:cursor-default disabled:opacity-40",
				"rounded-8 border border-terminal-line",
				"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terminal-accent"
			)}
			{...props}
		/>
	);
}
