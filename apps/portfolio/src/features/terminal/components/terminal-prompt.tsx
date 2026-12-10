import { cn } from "@dev-blog/ui";
import type { ChangeEvent, KeyboardEvent, SubmitEvent, SyntheticEvent } from "react";
import { useState } from "react";

function getCaretPosition(input: HTMLInputElement) {
	return input.selectionStart ?? input.value.length;
}

type TerminalPromptProps = {
	history: readonly string[];
	onSubmit: (command: string) => void;
};

export function TerminalPrompt({ history, onSubmit }: TerminalPromptProps) {
	const [value, setValue] = useState("");
	const [caretPosition, setCaretPosition] = useState(0);
	const [historyIndex, setHistoryIndex] = useState<number | null>(null);

	function showCommand(command: string, index: number | null) {
		setValue(command);
		setCaretPosition(command.length);
		setHistoryIndex(index);
	}

	function showHistoryEntry(index: number) {
		const command = history[index];
		if (command === undefined) {
			showCommand("", null);
			return;
		}

		showCommand(command, index);
	}

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue(event.currentTarget.value);
		setCaretPosition(getCaretPosition(event.currentTarget));
		setHistoryIndex(null);
	};

	const handleSelect = (event: SyntheticEvent<HTMLInputElement>) => {
		setCaretPosition(getCaretPosition(event.currentTarget));
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.nativeEvent.isComposing) {
			return;
		}

		const canGoBack = event.key === "ArrowUp" && history.length > 0;
		const canGoForward = event.key === "ArrowDown" && historyIndex !== null;

		if (canGoBack) {
			event.preventDefault();
			showHistoryEntry(historyIndex === null ? history.length - 1 : Math.max(historyIndex - 1, 0));
		}

		if (canGoForward) {
			event.preventDefault();
			showHistoryEntry(historyIndex + 1);
		}
	};

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(value);
		showCommand("", null);
	};

	return (
		<form onSubmit={handleSubmit} className="flex gap-2">
			<span aria-hidden className="text-terminal-dim">
				~
			</span>
			<span aria-hidden className="text-terminal-accent">
				$
			</span>
			<span className="group relative min-w-0 flex-1">
				<span aria-hidden className="whitespace-pre">
					{value.slice(0, caretPosition)}
					<span
						className={cn(
							"inline-block h-4 min-w-2 rounded-xs align-middle leading-4",
							"outline -outline-offset-1 outline-terminal-accent",
							"group-focus-within:bg-terminal-accent group-focus-within:text-terminal-bg"
						)}
					>
						{value.slice(caretPosition, caretPosition + 1)}
					</span>
					{value.slice(caretPosition + 1)}
				</span>
				<input
					aria-label="명령"
					autoFocus
					value={value}
					onChange={handleChange}
					onSelect={handleSelect}
					onKeyDown={handleKeyDown}
					autoComplete="off"
					autoCapitalize="none"
					spellCheck={false}
					className="absolute inset-0 size-full bg-transparent text-transparent caret-transparent outline-none"
				/>
			</span>
		</form>
	);
}
