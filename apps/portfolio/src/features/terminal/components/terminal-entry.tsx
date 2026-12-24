import { memo } from "react";

import type { TerminalEntry as TerminalEntryData } from "../types/terminal";
import { TerminalOutput } from "./terminal-output";

type TerminalEntryProps = {
	entry: TerminalEntryData;
};

export const TerminalEntry = memo(function TerminalEntry({ entry }: TerminalEntryProps) {
	return (
		<div className="flex flex-col gap-0.5">
			<p className="flex gap-2">
				<span aria-hidden className="text-terminal-dim">
					~
				</span>
				<span aria-hidden className="text-terminal-accent">
					$
				</span>
				<span className="whitespace-pre-wrap">{entry.command}</span>
			</p>
			{entry.output !== null && <TerminalOutput output={entry.output} isAnimated={entry.isAnimated} />}
		</div>
	);
});
