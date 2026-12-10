import { cn } from "@dev-blog/ui";
import type { LucideIcon } from "lucide-react";
import { Star, Table } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useRef } from "react";

import { usePresentation } from "../../../shared/lib/presentation";
import type { ProjectView, ProjectViewId } from "../content/project-views";
import { PROJECT_VIEWS } from "../content/project-views";
import { toViewPanelId, toViewTabId } from "../utils/view-tab-ids";

const VIEW_ICONS: Partial<Record<ProjectViewId, LucideIcon>> = { all: Table, featured: Star };

function getNextTabIndex(key: string, index: number) {
	const lastIndex = PROJECT_VIEWS.length - 1;

	switch (key) {
		case "ArrowRight":
			return index === lastIndex ? 0 : index + 1;
		case "ArrowLeft":
			return index === 0 ? lastIndex : index - 1;
		case "Home":
			return 0;
		case "End":
			return lastIndex;
		default:
			return null;
	}
}

type ProjectViewTabsProps = {
	idPrefix: string;
	selected: ProjectView;
	onSelect: (view: ProjectView) => void;
};

export function ProjectViewTabs({ idPrefix, selected, onSelect }: ProjectViewTabsProps) {
	const isScreen = usePresentation() === "screen";
	const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const nextIndex = getNextTabIndex(event.key, PROJECT_VIEWS.indexOf(selected));
		const nextView = nextIndex === null ? undefined : PROJECT_VIEWS[nextIndex];
		if (nextIndex === null || nextView === undefined) {
			return;
		}

		event.preventDefault();
		onSelect(nextView);
		tabRefs.current[nextIndex]?.focus();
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
			{PROJECT_VIEWS.map((view, index) => {
				const isSelected = view.id === selected.id;
				const Icon = VIEW_ICONS[view.id];
				const handleClick = () => onSelect(view);

				return (
					<button
						key={view.id}
						ref={(node) => {
							tabRefs.current[index] = node;
						}}
						type="button"
						role="tab"
						id={toViewTabId(idPrefix, view)}
						aria-selected={isSelected}
						aria-controls={toViewPanelId(idPrefix)}
						tabIndex={isSelected ? 0 : -1}
						onClick={handleClick}
						className={cn(
							"flex items-center whitespace-nowrap",
							"cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
							isScreen
								? "h-8 min-w-0 flex-1 justify-center rounded-8 text-caption-md"
								: "gap-1.5 border-b-2 px-2.5 text-label-md",
							isScreen && (isSelected ? "bg-bg-default text-text-primary" : "text-text-secondary"),
							!isScreen &&
								(isSelected ? "border-text-primary text-text-primary" : "border-transparent text-text-secondary")
						)}
					>
						{!isScreen && Icon && (
							<Icon aria-hidden className="text-text-tertiary" size={15} nonScalingStroke strokeWidth={1.6} />
						)}
						{view.label}
						{!isScreen && <span className="text-caption-md text-text-tertiary">{view.projects.length}</span>}
					</button>
				);
			})}
		</div>
	);
}
