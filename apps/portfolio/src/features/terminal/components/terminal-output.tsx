import { cn } from "@dev-blog/ui";

import { WHOAMI_ROWS } from "../content/profile";
import { HELP_ROWS } from "../services/terminal-commands";
import type { TerminalOutput as TerminalOutputData } from "../types/terminal";
import { DotMark } from "./dot-mark";
import { JumpGame } from "./jump-game";
import { PixelAnimation } from "./pixel-animation";
import { SnakeGame } from "./snake-game";
import { TerminalLine } from "./terminal-line";

type TerminalOutputProps = {
	output: TerminalOutputData;
	isAnimated: boolean;
};

export function TerminalOutput({ output, isAnimated }: TerminalOutputProps) {
	switch (output.kind) {
		case "snake":
			return <SnakeGame service={output.service} />;
		case "jump":
			return <JumpGame service={output.service} />;
		case "pixel":
			return <PixelAnimation />;
		case "help":
			return (
				<dl className="flex flex-col gap-0.5">
					{HELP_ROWS.map((row, index) => (
						<TerminalLine key={row.usage} index={index} isAnimated={isAnimated} className="flex gap-4">
							<dt className="w-33 shrink-0 whitespace-pre">{row.usage}</dt>
							<dd className="text-terminal-dim">{row.description}</dd>
						</TerminalLine>
					))}
				</dl>
			);
		case "whoami":
			return (
				<div className="mt-1.5 flex items-center gap-7">
					<DotMark isAnimated={isAnimated} />
					<dl className="flex flex-col gap-0.5">
						{WHOAMI_ROWS.map((row, index) => (
							<TerminalLine key={row.label} index={index} isAnimated={isAnimated} className="flex gap-4">
								<dt className="w-14 shrink-0 text-terminal-accent">{row.label}</dt>
								<dd>{row.value}</dd>
							</TerminalLine>
						))}
					</dl>
				</div>
			);
		case "lines":
			return output.lines.map((line, index) => (
				<TerminalLine
					key={index}
					index={index}
					isAnimated={isAnimated}
					className={cn("whitespace-pre-wrap", output.tone === "dim" && "text-terminal-dim")}
				>
					{line}
				</TerminalLine>
			));
	}
}
