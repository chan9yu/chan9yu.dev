import { cn } from "@dev-blog/ui";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

import type { Project } from "../content/projects";
import { toProjectFileName, toProjectPath } from "../content/projects";

type ProjectRowsProps = {
	projects: readonly Project[];
};

export function ProjectRows({ projects }: ProjectRowsProps) {
	return (
		<ul className="flex flex-col pt-0.5">
			{projects.map((project) => (
				<li key={project.slug} className="border-t border-border-subtle">
					<Link
						to={toProjectPath(project)}
						className={cn("flex items-center gap-2", "py-3 focus-visible:control-focus")}
					>
						<span className="flex min-w-0 flex-1 flex-col gap-0.5">
							<span className="text-label-md text-text-primary">{toProjectFileName(project)}</span>
							<span className="text-caption-md text-text-tertiary">{project.result}</span>
						</span>
						<ChevronRight
							aria-hidden
							className="shrink-0 text-text-tertiary"
							size={16}
							nonScalingStroke
							strokeWidth={2}
						/>
					</Link>
				</li>
			))}
		</ul>
	);
}
