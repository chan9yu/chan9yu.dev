import { cn } from "@chan9yu/ui";
import { ChevronRight, Code, Flag } from "lucide-react";
import { Link } from "react-router";

import { Property } from "../../../shared/components/doc/property";
import { PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import type { SideProject } from "../content/side-projects";
import { ProjectScreenshots } from "./project-screenshots";

type FeaturedProjectSectionProps = {
	project: SideProject;
	isScreen: boolean;
};

export function FeaturedProjectSection({ project, isScreen }: FeaturedProjectSectionProps) {
	return (
		<section className={cn("flex flex-col", isScreen ? "rounded-24 bg-bg-default p-5" : "pt-7")}>
			<div className="flex flex-col gap-2.5 text-text-primary">
				<h2 className={isScreen ? "text-h3-sm" : "text-h3-md"}>
					<Link
						className="flex items-center justify-between gap-2 rounded-6 focus-visible:control-focus"
						to={project.path}
					>
						{project.name}
						<ChevronRight size={20} aria-hidden />
					</Link>
				</h2>
				<p className="text-body-md">{project.description}</p>
			</div>
			<PropertyList>
				{project.status && (
					<Property icon={Flag} name="상태">
						{isScreen ? (
							<span className="text-balance">{project.status}</span>
						) : (
							<Tag tone="gray">{project.status}</Tag>
						)}
					</Property>
				)}
				<Property icon={Code} name="기술">
					{project.stack.map((skill) => (
						<Tag key={skill} tone="gray">
							{skill}
						</Tag>
					))}
				</Property>
			</PropertyList>
			<ProjectScreenshots project={project} />
		</section>
	);
}
