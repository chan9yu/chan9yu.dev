import type { TerminalDocument } from "../../features/terminal/types/terminal";
import { PROJECTS, toProjectFileName, toProjectPath } from "../../features/work/content/projects";

export const TERMINAL_DOCUMENTS: readonly TerminalDocument[] = PROJECTS.map((project) => ({
	name: toProjectFileName(project),
	to: toProjectPath(project)
}));
