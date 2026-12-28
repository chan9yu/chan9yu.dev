import type { PropsWithChildren } from "react";
import { useId } from "react";

import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { PageHeader } from "../../../shared/components/doc/page-header";
import type { ProjectDocument } from "../../../shared/types/project-document";
import { useScrollToHashSection } from "../hooks/use-scroll-to-hash-section";
import { Callout } from "./callout";
import { DocNeighbors } from "./doc-neighbors";
import { DocOutline } from "./doc-outline";
import { ProjectBody } from "./project-body";

type ProjectDocPageProps = PropsWithChildren<{
	project: ProjectDocument;
	projects: readonly ProjectDocument[];
	summary: string | undefined;
}>;

export function ProjectDocPage({ project, projects, summary, children }: ProjectDocPageProps) {
	const idPrefix = useId();

	const index = projects.indexOf(project);

	useScrollToHashSection(idPrefix, project.sections);

	return (
		<DocFrame
			measure="wide"
			aside={project.sections.length > 0 && <DocOutline idPrefix={idPrefix} sections={project.sections} />}
		>
			<PageHeader icon="doc" title={project.headline ?? project.name} summary={summary && <Callout>{summary}</Callout>}>
				{children}
			</PageHeader>
			{project.sections.length ? (
				<ProjectBody project={project} idPrefix={idPrefix} />
			) : (
				<div className="pt-4">
					<Callout>본문은 준비 중입니다.</Callout>
				</div>
			)}
			<DocNeighbors previous={projects[index - 1]} next={projects[index + 1]} />
		</DocFrame>
	);
}
