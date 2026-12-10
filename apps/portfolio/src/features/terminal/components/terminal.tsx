import { cn } from "@dev-blog/ui";
import { useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

import { useAppWindow } from "../../../shared/lib/app-window";
import { SHORTCUT_COMMANDS } from "../content/commands";
import type { TerminalDocument, TerminalEntry as TerminalEntryData } from "../types/terminal";
import { runCommand } from "../utils/run-command";
import { TerminalEntry } from "./terminal-entry";
import { TerminalPrompt } from "./terminal-prompt";

const INITIAL_ENTRIES: readonly TerminalEntryData[] = [
	{ id: 0, command: "help", output: { kind: "help" }, isAnimated: false },
	{ id: 1, command: "whoami", output: { kind: "whoami" }, isAnimated: false }
];

type TerminalProps = {
	documents: readonly TerminalDocument[];
};

export function Terminal({ documents }: TerminalProps) {
	const navigate = useNavigate();
	const appWindow = useAppWindow();
	const [entries, setEntries] = useState(INITIAL_ENTRIES);
	const scrollRef = useRef<HTMLDivElement>(null);
	const history = entries.map((entry) => entry.command.trim()).filter((command) => command !== "");

	useLayoutEffect(() => {
		const scroller = scrollRef.current;
		if (scroller !== null) {
			scroller.scrollTop = scroller.scrollHeight;
		}
	}, [entries]);

	const handleCommand = (command: string) => {
		const { output, action } = runCommand(command, documents);
		setEntries((previous) => [...previous, { id: previous.length, command, output, isAnimated: true }]);

		if (action?.kind === "navigate") {
			void navigate(action.to);
		}
		if (action?.kind === "href") {
			window.location.assign(action.href);
		}
		if (action?.kind === "close") {
			appWindow.close();
		}
	};

	return (
		<div className="flex h-full flex-col bg-terminal-bg font-mono text-mono-md text-terminal-text scheme-dark">
			<div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
				<div className="flex flex-col gap-3.5 px-5 py-4">
					<div role="log" aria-label="터미널 출력" className="flex flex-col gap-3.5">
						{entries.map((entry) => (
							<TerminalEntry key={entry.id} entry={entry} />
						))}
					</div>
					<TerminalPrompt history={history} onSubmit={handleCommand} />
				</div>
			</div>
			<div className="flex flex-wrap items-center gap-2 border-t border-terminal-line px-5 py-2.5">
				<span className="text-terminal-dim">눌러서 실행</span>
				{SHORTCUT_COMMANDS.map((command) => {
					const handleClick = () => handleCommand(command);

					return (
						<button
							key={command}
							type="button"
							onClick={handleClick}
							className={cn(
								"h-7 cursor-pointer px-2.5",
								"rounded-8 border border-terminal-line",
								"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terminal-accent"
							)}
						>
							{command}
						</button>
					);
				})}
			</div>
		</div>
	);
}
