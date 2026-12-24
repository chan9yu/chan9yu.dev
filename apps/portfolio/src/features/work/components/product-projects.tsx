import { cn } from "@dev-blog/ui";
import { FileText } from "lucide-react";
import { Link } from "react-router";

import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { Project } from "../content/projects";
import { toProjectFileName, toProjectPath } from "../content/projects";
import { DocTable } from "./doc-table";
import { ProjectRows } from "./project-rows";

type ProductProjectsProps = {
	projects: readonly Project[];
};

export function ProductProjects({ projects }: ProductProjectsProps) {
	if (usePresentation() === "screen") {
		return <ProjectRows projects={projects} />;
	}

	return (
		<DocTable
			columns={["이름", "결과"]}
			rows={projects.map((project) => [
				<Link
					to={toProjectPath(project)}
					className={cn("inline-flex items-center gap-2", "rounded-6 text-label-md focus-visible:control-focus")}
				>
					<FileText aria-hidden className="shrink-0 text-text-tertiary" size={16} nonScalingStroke strokeWidth={1.6} />
					{toProjectFileName(project)}
				</Link>,
				<span className="text-text-secondary">{project.result}</span>
			])}
		/>
	);
}
