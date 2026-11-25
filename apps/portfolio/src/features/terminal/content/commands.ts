export interface HelpRow {
	usage: string;
	description: string;
}

export const HELP_ROWS: readonly HelpRow[] = [
	{ usage: "ls", description: "프로젝트 목록" },
	{ usage: "open <이름>", description: "문서 열기" },
	{ usage: "whoami", description: "이름과 회사, 하는 일을 한 번에 보기" },
	{ usage: "resume", description: "이력서 PDF 받기" },
	{ usage: "mail", description: "메일 보내기" },
	{ usage: "snake", description: "지렁이 게임" },
	{ usage: "jump", description: "장애물 넘기 게임" },
	{ usage: "pixel", description: "몇 초짜리 도트 애니메이션" },
	{ usage: "exit", description: "터미널 닫기" }
];

export const SHORTCUT_COMMANDS = ["help", "ls", "whoami", "snake", "pixel"] as const;
