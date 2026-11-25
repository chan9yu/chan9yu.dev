export interface TerminalDocument {
	name: string;
	to: string;
}

export type TerminalOutput =
	{ kind: "help" } | { kind: "whoami" } | { kind: "lines"; tone: "text" | "dim"; lines: readonly string[] };

export interface TerminalEntry {
	id: number;
	command: string;
	output: TerminalOutput | null;
	isAnimated: boolean;
}

export type CommandAction = { kind: "navigate"; to: string } | { kind: "href"; href: string } | { kind: "close" };

export interface CommandResult {
	output: TerminalOutput | null;
	action?: CommandAction;
}
