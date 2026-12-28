import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { DocSection } from "../../../shared/components/doc/doc-section";
import { PageHeader } from "../../../shared/components/doc/page-header";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import { SIDE_PROJECTS } from "../content/side-projects";
import { FeaturedProjectSection } from "./featured-project-section";
import { OtherProject } from "./other-project";

export function SideProjectsPage() {
	const isScreen = usePresentation() === "screen";
	const projects = SIDE_PROJECTS.filter((project) => !project.featured).map((project) => (
		<OtherProject key={project.name} project={project} isScreen={isScreen} />
	));

	return (
		<DocFrame measure="wide">
			{!isScreen && <PageHeader icon="side-projects" title="사이드 프로젝트" />}
			{SIDE_PROJECTS.filter((project) => project.featured).map((project) => (
				<FeaturedProjectSection key={project.slug} project={project} isScreen={isScreen} />
			))}
			{projects.length > 0 &&
				(isScreen ? (
					<section className="flex flex-col gap-3.5">
						<h2 className="sr-only">다른 프로젝트</h2>
						{projects}
					</section>
				) : (
					<DocSection title="다른 프로젝트">
						<div className="flex flex-col">{projects}</div>
					</DocSection>
				))}
		</DocFrame>
	);
}
