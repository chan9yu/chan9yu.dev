import { SideProjectProperties } from "../../features/side-projects/components/side-project-properties";
import { findSideProject, SIDE_PROJECTS } from "../../features/side-projects/content/side-projects";
import { ProjectDocPage } from "../../features/work/components/project-doc-page";
import type { AppContentProps } from "../../shared/types/app";

export function SideProjectContent({ params }: AppContentProps) {
	const project = findSideProject(params.project);
	if (!project) {
		throw new Error(`사이드 프로젝트 ${params.project}가 목록에 없다`);
	}

	return (
		<ProjectDocPage
			key={project.slug}
			project={project}
			projects={SIDE_PROJECTS}
			summary={project.summary ?? project.description}
		>
			<SideProjectProperties project={project} />
		</ProjectDocPage>
	);
}
