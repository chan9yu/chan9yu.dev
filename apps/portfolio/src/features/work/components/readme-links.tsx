import { toProjectPath } from "../content/projects";
import type { ReadmeProject } from "../utils/readme-project";
import { PageLink } from "./page-link";

type ReadmeLinksProps = {
	projects: readonly ReadmeProject[];
};

export function ReadmeLinks({ projects }: ReadmeLinksProps) {
	return (
		<ul>
			{projects.map((project) => (
				<li key={project.slug}>
					<PageLink to={toProjectPath(project)}>{project.readmeLine}</PageLink>
				</li>
			))}
		</ul>
	);
}
