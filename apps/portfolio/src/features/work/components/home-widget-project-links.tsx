import { PROJECTS } from "../content/projects";
import { hasReadmeLine } from "../utils/readme-project";
import { ReadmeLinks } from "./readme-links";

export function HomeWidgetProjectLinks() {
	return (
		<div className="-ml-2">
			<ReadmeLinks projects={PROJECTS.filter(hasReadmeLine).filter((project) => project.onHomeWidget)} />
		</div>
	);
}
