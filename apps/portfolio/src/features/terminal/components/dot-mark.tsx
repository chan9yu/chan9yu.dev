import { cn } from "@dev-blog/ui";

import { DOT_MARK } from "../constants/dot-mark";
import { TerminalLine } from "./terminal-line";

type DotMarkProps = {
	isAnimated: boolean;
};

export function DotMark({ isAnimated }: DotMarkProps) {
	return (
		<TerminalLine index={0} isAnimated={isAnimated} aria-hidden className="grid shrink-0 grid-cols-9 gap-0.5">
			{DOT_MARK.flatMap((row, rowIndex) =>
				Array.from(row, (cell, columnIndex) => (
					<span
						key={`${rowIndex}-${columnIndex}`}
						className={cn("size-2.25 rounded-xs", cell === "#" && "bg-terminal-accent")}
					/>
				))
			)}
		</TerminalLine>
	);
}
