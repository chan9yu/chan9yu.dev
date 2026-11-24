import { ChevronRight, FileText } from "lucide-react";
import { Link } from "react-router";

import { DocTable } from "../../../shared/components/doc/doc-table";
import { usePresentation } from "../../../shared/lib/presentation";
import type { Project } from "../content/projects";
import { toProjectFileName, toProjectPath } from "../content/projects";

const FOCUS_RING_CLASS = "focus-visible:outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2";

type ProjectRowsProps = {
	projects: readonly Project[];
};

function ProjectRows({ projects }: ProjectRowsProps) {
	return (
		<ul className="flex flex-col pt-0.5">
			{projects.map((project) => (
				<li key={project.slug} className="border-border-subtle border-t">
					<Link to={toProjectPath(project)} className={`flex items-center gap-2 py-3 ${FOCUS_RING_CLASS}`}>
						<span className="flex min-w-0 flex-1 flex-col gap-0.5">
							<span className="text-label-md text-text-primary">{toProjectFileName(project)}</span>
							<span className="text-caption-md text-text-tertiary">{project.result}</span>
						</span>
						<ChevronRight
							aria-hidden
							className="text-text-tertiary shrink-0"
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
			className={`text-label-md rounded-6 inline-flex items-center gap-2 ${FOCUS_RING_CLASS}`}
		>
			<FileText aria-hidden className="text-text-tertiary shrink-0" size={16} nonScalingStroke strokeWidth={1.6} />
			{toProjectFileName(project)}
		</Link>,
		<span className="text-text-secondary">{project.result}</span>
	]);

	return <DocTable columns={["이름", "결과"]} rows={rows} />;
}
