import { cn } from "@dev-blog/ui";

import { useTerminalPrompt } from "../hooks/use-terminal-prompt";

type TerminalPromptProps = {
	history: readonly string[];
	onSubmit: (command: string) => void;
};

export function TerminalPrompt({ history, onSubmit }: TerminalPromptProps) {
	const { value, caretPosition, handleSelect, handleChange, handleKeyDown, handleSubmit } = useTerminalPrompt(
		history,
		onSubmit
	);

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
					className="absolute inset-0 size-full bg-transparent text-transparent caret-transparent focus:outline-hidden"
				/>
			</span>
		</form>
	);
}
