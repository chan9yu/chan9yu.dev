import { useId, useMemo } from "react";

import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { PageHeader } from "../../../shared/components/doc/page-header";
import type { Project } from "../content/projects";
import { PROJECTS, toProjectDocTitle } from "../content/projects";
import { useScrollToHashSection } from "../hooks/use-scroll-to-hash-section";
import { Callout } from "./callout";
import { createBodyComponents } from "./create-body-components";
import { DocNeighbors } from "./doc-neighbors";
import { DocOutline } from "./doc-outline";
import { DocProperties } from "./doc-properties";

type ProjectDocPageProps = {
	project: Project;
};

export function ProjectDocPage({ project }: ProjectDocPageProps) {
	const idPrefix = useId();
	const bodyComponents = useMemo(() => createBodyComponents(idPrefix), [idPrefix]);
	const index = PROJECTS.indexOf(project);

	useScrollToHashSection(idPrefix, project.sections);

	return (
		<DocFrame
			measure="wide"
			aside={project.sections.length > 0 && <DocOutline idPrefix={idPrefix} sections={project.sections} />}
		>
			<PageHeader
				icon="doc"
				title={toProjectDocTitle(project)}
				summary={project.writeup && <Callout>{project.writeup.summary}</Callout>}
			>
				<DocProperties project={project} />
			</PageHeader>
			<project.Body components={bodyComponents} />
			<DocNeighbors previous={PROJECTS[index - 1]} next={PROJECTS[index + 1]} />
		</DocFrame>
	);
}
