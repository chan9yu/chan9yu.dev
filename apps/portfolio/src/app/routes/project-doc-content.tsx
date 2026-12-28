import { DocProperties } from "../../features/work/components/doc-properties";
import { ProjectDocPage } from "../../features/work/components/project-doc-page";
import { findProject, PROJECTS } from "../../features/work/content/projects";
import type { AppContentProps } from "../../shared/types/app";

export function ProjectDocContent({ params }: AppContentProps) {
	const project = findProject(params.product, params.doc);
	if (project === undefined) {
		throw new Error(`문서 ${params.product}/${params.doc}가 프로젝트 목록에 없다`);
	}

	return (
		<ProjectDocPage key={project.slug} project={project} projects={PROJECTS} summary={project.writeup?.summary}>
			<DocProperties project={project} />
		</ProjectDocPage>
	);
}
