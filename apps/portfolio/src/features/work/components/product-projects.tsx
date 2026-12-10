import { cn } from "@dev-blog/ui";
import { ChevronRight, FileText } from "lucide-react";
import { Link } from "react-router";

import { DocTable } from "../../../shared/components/doc/doc-table";
import { usePresentation } from "../../../shared/lib/presentation";
import type { Project } from "../content/projects";
import { toProjectFileName, toProjectPath } from "../content/projects";

type ProjectRowsProps = {
	projects: readonly Project[];
};

function ProjectRows({ projects }: ProjectRowsProps) {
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

type ProductProjectsProps = {
	projects: readonly Project[];
};

export function ProductProjects({ projects }: ProductProjectsProps) {
	if (usePresentation() === "screen") {
		return <ProjectRows projects={projects} />;
	}

	const rows = projects.map((project) => [
		<Link
			to={toProjectPath(project)}
			className={cn("inline-flex items-center gap-2", "rounded-6 text-label-md focus-visible:control-focus")}
		>
			<FileText aria-hidden className="shrink-0 text-text-tertiary" size={16} nonScalingStroke strokeWidth={1.6} />
			{toProjectFileName(project)}
		</Link>,
		<span className="text-text-secondary">{project.result}</span>
	]);

	return <DocTable columns={["이름", "결과"]} rows={rows} />;
}
