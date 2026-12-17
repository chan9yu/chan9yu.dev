import type { CommandResult, TerminalDocument, TerminalEntry, TerminalOutput } from "../types/terminal";
import { SnapshotService } from "./snapshot-service";
import { createLineResult, TERMINAL_COMMANDS } from "./terminal-commands";

const INITIAL_ENTRIES: readonly TerminalEntry[] = [
	{ id: 0, command: "help", output: { kind: "help" }, isAnimated: false },
	{ id: 1, command: "whoami", output: { kind: "whoami" }, isAnimated: false }
];

type TerminalSnapshot = {
	entries: readonly TerminalEntry[];
	history: readonly string[];
	isGameRunning: boolean;
};

function createSnapshot(entries: readonly TerminalEntry[]): TerminalSnapshot {
	return {
		entries,
		history: entries.map((entry) => entry.command.trim()).filter((command) => command !== ""),
		isGameRunning: entries.some(({ output }) => output !== null && "service" in output)
	};
}

export class TerminalService extends SnapshotService<TerminalSnapshot> {
	private readonly documents: readonly TerminalDocument[];

	public constructor(documents: readonly TerminalDocument[]) {
		super(createSnapshot(INITIAL_ENTRIES));
		this.documents = documents;
	}

	public run(input: string) {
		const id = this.snapshot.entries.length;
		const { output, action } = this.createResult(input, id);
		const entry: TerminalEntry = { id, command: input, output, isAnimated: true };

		this.update(createSnapshot([...this.snapshot.entries, entry]));

		return action;
	}

	private createResult(input: string, entryId: number): CommandResult {
		const [name = "", ...args] = input.trim().split(/\s+/);
		if (name === "") {
			return { output: null };
		}

		const command = TERMINAL_COMMANDS.find((candidate) => candidate.name === name);
		if (command === undefined) {
			return createLineResult("dim", `${name}: 없는 명령입니다`);
		}

		return command.run({
			args,
			documents: this.documents,
			onGameExit: (best) => this.replaceOutput(entryId, `${name}: 최고 ${best}점`)
		});
	}

	private replaceOutput(entryId: number, line: string) {
		const output: TerminalOutput = { kind: "lines", tone: "text", lines: [line] };
		const entries = this.snapshot.entries.map((entry) => (entry.id === entryId ? { ...entry, output } : entry));

		this.update(createSnapshot(entries));
	}
}
