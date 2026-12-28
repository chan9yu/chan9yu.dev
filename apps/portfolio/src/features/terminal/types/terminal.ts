import type { JumpGameService } from "../services/jump-game-service";
import type { SnakeGameService } from "../services/snake-game-service";

type HelpOutput = {
	kind: "help";
};

type WhoamiOutput = {
	kind: "whoami";
};

type PixelOutput = {
	kind: "pixel";
};

type SnakeOutput = {
	kind: "snake";
	service: SnakeGameService;
};

type JumpOutput = {
	kind: "jump";
	service: JumpGameService;
};

type LinesOutput = {
	kind: "lines";
	tone: LineTone;
	lines: readonly string[];
};

type NavigateAction = {
	kind: "navigate";
	to: string;
};

type HrefAction = {
	kind: "href";
	href: string;
	newTab?: boolean;
};

type CloseAction = {
	kind: "close";
};

export type TerminalDocument = {
	name: string;
	to: string;
};

export type LineTone = "text" | "dim";

export type TerminalOutput = HelpOutput | WhoamiOutput | PixelOutput | SnakeOutput | JumpOutput | LinesOutput;

export type TerminalEntry = {
	id: number;
	command: string;
	output: TerminalOutput | null;
	isAnimated: boolean;
};

export type CommandAction = NavigateAction | HrefAction | CloseAction;

export type CommandResult = {
	output: TerminalOutput | null;
	action?: CommandAction;
};
