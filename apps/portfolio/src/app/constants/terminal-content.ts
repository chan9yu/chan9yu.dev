import { SIDE_PROJECTS } from "../../features/side-projects/content/side-projects";
import type { TerminalDocument } from "../../features/terminal/types/terminal";
import { PROJECTS, toProjectFileName } from "../../features/work/content/projects";

export const TERMINAL_DOCUMENTS: readonly TerminalDocument[] = [
	...PROJECTS.map((project) => ({
		name: toProjectFileName(project),
		to: project.path
	})),
	...SIDE_PROJECTS.map((project) => ({ name: `${project.name}.md`, to: project.path }))
];
