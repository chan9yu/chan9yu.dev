import { cn } from "@chan9yu/ui";

import { Figure } from "../../../shared/components/doc/figure";
import type { SideProject } from "../content/side-projects";

type ProjectScreenshotsProps = {
	project: SideProject;
};

export function ProjectScreenshots({ project }: ProjectScreenshotsProps) {
	if (project.screenshots.length === 0) {
		return null;
	}

	return (
		<ul className={cn("gap-3 pt-4", project.screenshotKind === "phone" ? "flex" : "grid grid-cols-2")}>
			{project.screenshots.map(({ image, alt }) => (
				<li key={image} className={project.screenshotKind === "phone" ? "max-w-32 min-w-0 flex-1" : undefined}>
					<Figure src={image} alt={alt} />
				</li>
			))}
		</ul>
	);
}
