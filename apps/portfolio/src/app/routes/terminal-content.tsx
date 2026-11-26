import { Terminal } from "../../features/terminal/components/terminal";
import type { TerminalDocument } from "../../features/terminal/types/terminal";
import { PROJECTS, toProjectFileName, toProjectPath } from "../../features/work/content/projects";

const TERMINAL_DOCUMENTS: readonly TerminalDocument[] = PROJECTS.map((project) => ({
	name: toProjectFileName(project),
	to: toProjectPath(project)
}));

export function TerminalContent() {
	return <Terminal documents={TERMINAL_DOCUMENTS} />;
}
