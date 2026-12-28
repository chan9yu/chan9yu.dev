import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useNavigate } from "react-router";

import { useAppWindow } from "../../../shared/hooks/use-app-window";
import { SHORTCUT_COMMANDS } from "../services/terminal-commands";
import { TerminalService } from "../services/terminal-service";
import type { TerminalDocument } from "../types/terminal";
import { TerminalButton } from "./terminal-button";
import { TerminalEntry } from "./terminal-entry";
import { TerminalPrompt } from "./terminal-prompt";

type TerminalProps = {
	documents: readonly TerminalDocument[];
};

export function Terminal({ documents }: TerminalProps) {
	const navigate = useNavigate();
	const appWindow = useAppWindow();

	const [service] = useState(() => new TerminalService(documents));
	const { entries, history, isGameRunning } = useSyncExternalStore(service.subscribe, service.getSnapshot);

	const scrollRef = useRef<HTMLDivElement>(null);

	useLayoutEffect(() => {
		const scroller = scrollRef.current;
		if (scroller !== null) {
			scroller.scrollTop = scroller.scrollHeight;
		}
	}, [entries]);

	const handleCommand = (command: string) => {
		const action = service.run(command);

		switch (action?.kind) {
			case "navigate":
				void navigate(action.to);
				break;
			case "href":
				if (action.newTab) {
					window.open(action.href, "_blank", "noreferrer");
				} else {
					window.location.assign(action.href);
				}
				break;
			case "close":
				appWindow.close();
				break;
		}
	};

	return (
		<div className="flex h-full flex-col bg-terminal-bg font-mono text-mono-md text-terminal-text scheme-dark">
			<div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto scrollbar-terminal">
				<div className="flex flex-col gap-3.5 px-5 py-4">
					<div role="log" aria-label="터미널 출력" className="flex flex-col gap-3.5">
						{entries.map((entry) => (
							<TerminalEntry key={entry.id} entry={entry} />
						))}
					</div>
					{!isGameRunning && <TerminalPrompt history={history} onSubmit={handleCommand} />}
				</div>
			</div>
			<div className="flex flex-wrap items-center gap-2 border-t border-terminal-line px-5 py-2.5">
				<span className="text-terminal-dim">눌러서 실행</span>
				{SHORTCUT_COMMANDS.map((command) => {
					const handleClick = () => handleCommand(command);

					return (
						<TerminalButton key={command} disabled={isGameRunning} onClick={handleClick}>
							{command}
						</TerminalButton>
					);
				})}
			</div>
		</div>
	);
}
