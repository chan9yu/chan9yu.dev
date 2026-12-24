import { useId } from "react";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import { useProjectView } from "../hooks/use-project-view";
import { toViewPanelId, toViewTabId } from "../utils/view-tab-ids";
import { ProjectList } from "./project-list";
import { ProjectTable } from "./project-table";
import { ProjectViewTabs } from "./project-view-tabs";

export function WorkPage() {
	const isScreen = usePresentation() === "screen";
	const idPrefix = useId();
	const { view, selectView } = useProjectView();

	const tabs = <ProjectViewTabs idPrefix={idPrefix} selected={view} onSelect={selectView} />;
	const panelProps = { role: "tabpanel", id: toViewPanelId(idPrefix), "aria-labelledby": toViewTabId(idPrefix, view) };

	if (isScreen) {
		return (
			<div className="flex flex-col gap-3.5 px-4 pt-1 pb-4 break-keep">
				{tabs}
				<div {...panelProps}>
					<ProjectList projects={view.projects} />
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col px-16 pt-6 pb-2 break-keep">
			<header className="flex items-center gap-3">
				<AppIcon name="folder-rsupport" size={40} />
				<h1 className="text-h1-md text-text-primary">알서포트</h1>
			</header>
			<div className="pt-5">{tabs}</div>
			<div {...panelProps}>
				<ProjectTable projects={view.projects} />
			</div>
		</div>
	);
}
