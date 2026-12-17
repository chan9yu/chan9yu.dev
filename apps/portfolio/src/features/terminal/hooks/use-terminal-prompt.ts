import type { ChangeEvent, KeyboardEvent, SubmitEvent, SyntheticEvent } from "react";
import { useState } from "react";

export function useTerminalPrompt(history: readonly string[], onSubmit: (command: string) => void) {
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

	const handleSelect = (event: SyntheticEvent<HTMLInputElement>) => {
		const input = event.currentTarget;

		setCaretPosition(input.selectionStart ?? input.value.length);
	};

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setValue(event.currentTarget.value);
		setHistoryIndex(null);
		handleSelect(event);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.nativeEvent.isComposing) {
			return;
		}

		const canGoBack = event.key === "ArrowUp" && history.length > 0;
		const canGoForward = event.key === "ArrowDown" && historyIndex !== null;

		if (!canGoBack && !canGoForward) {
			return;
		}

		const index = historyIndex ?? history.length;

		event.preventDefault();
		showHistoryEntry(canGoBack ? Math.max(index - 1, 0) : index + 1);
	};

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(value);
		showCommand("", null);
	};

	return { value, caretPosition, handleSelect, handleChange, handleKeyDown, handleSubmit };
}
