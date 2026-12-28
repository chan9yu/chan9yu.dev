import { renderToStaticMarkup } from "react-dom/server";

import { SIDE_PROJECTS } from "../../features/side-projects/content/side-projects";
import { ProjectBody } from "../../features/work/components/project-body";
import { PROJECTS } from "../../features/work/content/projects";
import { PresentationContext } from "../../shared/lib/presentation";
import { resumeUrl } from "../../shared/lib/resume";

if (resumeUrl === undefined) {
	console.warn("[portfolio] contents/portfolio/profile/resume.pdf가 없어 이력서 링크와 명령을 표시하지 않습니다.");
}

for (const project of [...PROJECTS, ...SIDE_PROJECTS]) {
	renderToStaticMarkup(
		<PresentationContext value="window">
			<ProjectBody project={project} idPrefix="verify" />
		</PresentationContext>
	);
}
