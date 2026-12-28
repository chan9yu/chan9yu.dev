import { profile } from "../../../shared/lib/profile";
import { resumeUrl } from "../../../shared/lib/resume";
import type { CommandAction, CommandResult, LineTone, TerminalDocument } from "../types/terminal";
import { JumpGameService } from "./jump-game-service";
import { SnakeGameService } from "./snake-game-service";

type CommandContext = {
	args: readonly string[];
	documents: readonly TerminalDocument[];
	onGameExit: (best: number) => void;
};

type TerminalCommand = {
	name: string;
	usage?: string;
	description?: string;
	isShortcut?: boolean;
	run: (context: CommandContext) => CommandResult;
};

export function createLineResult(tone: LineTone, line: string, action?: CommandAction): CommandResult {
	return {
		output: {
			kind: "lines",
			tone,
			lines: [line]
		},
		action
	};
}

function openDocument(name: string, documents: readonly TerminalDocument[]): CommandResult {
	if (name === "") {
		return createLineResult("dim", "open: 문서 이름이 필요합니다");
	}

	const match = documents.find((candidate) => candidate.name === name || candidate.name === `${name}.md`);
	if (match === undefined) {
		return createLineResult("dim", `open: ${name}: 없는 문서입니다`);
	}

	return {
		output: null,
		action: {
			kind: "navigate",
			to: match.to
		}
	};
}

function resumeCommands(href: string | undefined): TerminalCommand[] {
	if (!href) {
		return [];
	}
	return [
		{
			name: "resume",
			description: "이력서 PDF 새 탭에서 열기",
			run: () => ({ output: null, action: { kind: "href", href, newTab: true } })
		}
	];
}

export const TERMINAL_COMMANDS: readonly TerminalCommand[] = [
	{
		name: "help",
		isShortcut: true,
		run: () => ({ output: { kind: "help" } })
	},
	{
		name: "ls",
		description: "프로젝트 목록",
		isShortcut: true,
		run: ({ documents }) => ({ output: { kind: "lines", tone: "text", lines: documents.map(({ name }) => name) } })
	},
	{
		name: "open",
		usage: "open <이름>",
		description: "문서 열기",
		run: ({ args, documents }) => openDocument(args.join(" "), documents)
	},
	{
		name: "whoami",
		description: "이름과 회사, 하는 일을 한 번에 보기",
		isShortcut: true,
		run: () => ({ output: { kind: "whoami" } })
	},
	...resumeCommands(resumeUrl),
	{
		name: "mail",
		description: "메일 보내기",
		run: () => createLineResult("text", profile.email, { kind: "href", href: `mailto:${profile.email}` })
	},
	{
		name: "snake",
		description: "지렁이 게임",
		isShortcut: true,
		run: ({ onGameExit }) => ({ output: { kind: "snake", service: new SnakeGameService(onGameExit) } })
	},
	{
		name: "jump",
		description: "장애물 넘기 게임",
		run: ({ onGameExit }) => ({ output: { kind: "jump", service: new JumpGameService(onGameExit) } })
	},
	{
		name: "pixel",
		description: "몇 초짜리 도트 애니메이션",
		isShortcut: true,
		run: () => ({ output: { kind: "pixel" } })
	},
	{
		name: "exit",
		description: "터미널 닫기",
		run: () => ({ output: null, action: { kind: "close" } })
	}
];

export const HELP_ROWS = TERMINAL_COMMANDS.flatMap(({ name, usage = name, description }) =>
	description === undefined ? [] : [{ usage, description }]
);

export const SHORTCUT_COMMANDS = TERMINAL_COMMANDS.filter(({ isShortcut }) => isShortcut).map(({ name }) => name);
