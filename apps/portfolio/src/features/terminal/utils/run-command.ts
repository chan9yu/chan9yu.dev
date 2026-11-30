import { profile } from "../../../shared/lib/profile";
import type { CommandAction, CommandResult, TerminalDocument } from "../types/terminal";

const UNAVAILABLE_COMMANDS = new Set(["snake", "jump", "pixel"]);

function createLineResult(tone: "text" | "dim", line: string, action?: CommandAction): CommandResult {
	return { output: { kind: "lines", tone, lines: [line] }, action };
}

function openDocument(name: string, documents: readonly TerminalDocument[]): CommandResult {
	if (name === "") {
		return createLineResult("dim", "open: 문서 이름이 필요합니다");
	}

	const match = documents.find((candidate) => candidate.name === name || candidate.name === `${name}.md`);
	if (match === undefined) {
		return createLineResult("dim", `open: ${name}: 없는 문서입니다`);
	}

	return { output: null, action: { kind: "navigate", to: match.to } };
}

export function runCommand(input: string, documents: readonly TerminalDocument[]): CommandResult {
	const [name = "", ...args] = input.trim().split(/\s+/);
	if (name === "") {
		return { output: null };
	}

	if (UNAVAILABLE_COMMANDS.has(name)) {
		return createLineResult("dim", `${name}: 준비 중입니다`);
	}

	switch (name) {
		case "help":
			return { output: { kind: "help" } };
		case "ls":
			return { output: { kind: "lines", tone: "text", lines: documents.map((candidate) => candidate.name) } };
		case "open":
			return openDocument(args.join(" "), documents);
		case "whoami":
			return { output: { kind: "whoami" } };
		case "resume":
			return createLineResult("dim", "resume: 이력서 PDF가 아직 없습니다");
		case "exit":
			return { output: null, action: { kind: "close" } };
		case "mail":
			return createLineResult("text", profile.email, { kind: "href", href: `mailto:${profile.email}` });
		default:
			return createLineResult("dim", `${name}: 없는 명령입니다`);
	}
}
