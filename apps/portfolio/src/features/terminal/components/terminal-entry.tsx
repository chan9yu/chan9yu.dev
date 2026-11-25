import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";
import { memo } from "react";

import { HELP_ROWS } from "../content/commands";
import { WHOAMI_ROWS } from "../content/profile";
import type { TerminalEntry as TerminalEntryData, TerminalOutput } from "../types/terminal";

const DOT_MARK: readonly string[] = ["..#...#..", ".#.....#.", "#.......#", ".#.....#.", "..#...#.."];

const LINE_DELAY_MS = 20;
const LINE_REVEAL_CLASS = "motion-safe:starting:opacity-0 motion-safe:transition-opacity motion-safe:duration-0";

type LineProps = ComponentProps<"div"> & {
	index: number;
	isAnimated: boolean;
};

function Line({ index, isAnimated, className, ...props }: LineProps) {
	return (
		<div
			className={cn(className, isAnimated && LINE_REVEAL_CLASS)}
			style={isAnimated ? { transitionDelay: `${index * LINE_DELAY_MS}ms` } : undefined}
			{...props}
		/>
	);
}

type DotMarkProps = {
	isAnimated: boolean;
};

function DotMark({ isAnimated }: DotMarkProps) {
	return (
		<Line index={0} isAnimated={isAnimated} aria-hidden className="grid shrink-0 grid-cols-9 gap-0.5">
			{DOT_MARK.flatMap((row, rowIndex) =>
				Array.from(row, (cell, columnIndex) => (
					<span
						key={`${rowIndex}-${columnIndex}`}
						className={cn("size-2.25 rounded-xs", cell === "#" && "bg-terminal-accent")}
					/>
				))
			)}
		</Line>
	);
}

type TerminalOutputLinesProps = {
	output: TerminalOutput;
	isAnimated: boolean;
};

function TerminalOutputLines({ output, isAnimated }: TerminalOutputLinesProps) {
	switch (output.kind) {
		case "help":
			return (
				<dl className="flex flex-col gap-0.5">
					{HELP_ROWS.map((row, index) => (
						<Line key={row.usage} index={index} isAnimated={isAnimated} className="flex gap-4">
							<dt className="w-33 shrink-0 whitespace-pre">{row.usage}</dt>
							<dd className="text-terminal-dim">{row.description}</dd>
						</Line>
					))}
				</dl>
			);
		case "whoami":
			return (
				<div className="mt-1.5 flex items-center gap-7">
					<DotMark isAnimated={isAnimated} />
					<dl className="flex flex-col gap-0.5">
						{WHOAMI_ROWS.map((row, index) => (
							<Line key={row.label} index={index} isAnimated={isAnimated} className="flex gap-4">
								<dt className="text-terminal-accent w-14 shrink-0">{row.label}</dt>
								<dd>{row.value}</dd>
							</Line>
						))}
					</dl>
				</div>
			);
		case "lines":
			return output.lines.map((line, index) => (
				<Line
					key={index}
					index={index}
					isAnimated={isAnimated}
					className={cn("whitespace-pre-wrap", output.tone === "dim" && "text-terminal-dim")}
				>
					{line}
				</Line>
			));
	}
}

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
			{entry.output !== null && <TerminalOutputLines output={entry.output} isAnimated={entry.isAnimated} />}
		</div>
	);
});
