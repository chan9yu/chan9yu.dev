import { cn } from "@chan9yu/ui";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

import { Tag } from "../../../shared/components/doc/tag";
import type { SideProject } from "../content/side-projects";
import { ProjectScreenshots } from "./project-screenshots";

type OtherProjectProps = {
	project: SideProject;
	isScreen: boolean;
};

export function OtherProject({ project, isScreen }: OtherProjectProps) {
	return (
		<section
			className={cn(
				"flex flex-col gap-1.5",
				isScreen ? "rounded-24 bg-bg-default p-5" : "border-t border-border-subtle py-4"
			)}
		>
			<h3>
				<Link
					to={project.path}
					className="flex items-center justify-between gap-3 type-body-strong text-text-primary focus-visible:control-focus"
				>
					{project.name}
					<ChevronRight size={16} aria-hidden />
				</Link>
			</h3>
			<p className="text-small-md text-text-secondary">{project.description}</p>
			<div className="flex flex-wrap gap-1.5 pt-1">
				{project.stack.map((tag) => (
					<Tag key={tag} tone="gray">
						{tag}
					</Tag>
				))}
			</div>
			<ProjectScreenshots project={project} />
		</section>
	);
}
