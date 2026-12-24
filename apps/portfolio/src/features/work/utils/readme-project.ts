import type { Project } from "../content/projects";

export type ReadmeProject = Project & { readmeLine: string };

export function hasReadmeLine(project: Project): project is ReadmeProject {
	return project.readmeLine !== undefined;
}
