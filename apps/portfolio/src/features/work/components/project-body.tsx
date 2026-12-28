import { useMemo } from "react";

import { documentMedia, DocumentMediaContext } from "../../../shared/lib/document-media";
import type { ProjectDocument } from "../../../shared/types/project-document";
import { createBodyComponents } from "./create-body-components";

type ProjectBodyProps = {
	project: ProjectDocument;
	idPrefix: string;
};

export function ProjectBody({ project, idPrefix }: ProjectBodyProps) {
	const components = useMemo(() => createBodyComponents(idPrefix), [idPrefix]);
	const media = useMemo(() => documentMedia(project.folder), [project.folder]);

	return (
		<DocumentMediaContext value={media}>
			<project.Body components={components} />
		</DocumentMediaContext>
	);
}
