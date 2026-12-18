import { cn } from "@dev-blog/ui";
import type { KeyboardEvent } from "react";

import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { ProjectView } from "../content/project-views";
import { PROJECT_VIEWS } from "../content/project-views";
import { getNextTabIndex } from "../utils/get-next-tab-index";
import { ProjectViewTab } from "./project-view-tab";

type ProjectViewTabsProps = {
	idPrefix: string;
	selected: ProjectView;
	onSelect: (view: ProjectView) => void;
};

export function ProjectViewTabs({ idPrefix, selected, onSelect }: ProjectViewTabsProps) {
	const isScreen = usePresentation() === "screen";

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const nextIndex = getNextTabIndex(event.key, PROJECT_VIEWS.indexOf(selected));
		if (nextIndex === null) {
			return;
		}

		const nextView = PROJECT_VIEWS[nextIndex];
		if (nextView === undefined) {
			return;
		}

		const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');

		event.preventDefault();
		onSelect(nextView);
		tabs[nextIndex]?.focus();
	};

	return (
		<div
			role="tablist"
			aria-label="프로젝트 보기"
			onKeyDown={handleKeyDown}
			className={cn(
				"flex",
				isScreen ? "rounded-12 bg-bg-muted p-0.75" : "items-start gap-1 border-b border-border-subtle"
			)}
		>
			{PROJECT_VIEWS.map((view) => (
				<ProjectViewTab
					key={view.id}
					idPrefix={idPrefix}
					view={view}
					isSelected={view.id === selected.id}
					onSelect={onSelect}
				/>
			))}
		</div>
	);
}
