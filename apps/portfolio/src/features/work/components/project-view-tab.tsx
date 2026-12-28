import { tv } from "@chan9yu/ui";

import { usePresentation } from "../../../shared/hooks/use-presentation";
import { VIEW_ICONS } from "../constants/project-view-tabs";
import type { ProjectView } from "../content/project-views";
import { toViewPanelId, toViewTabId } from "../utils/view-tab-ids";

const projectViewTab = tv({
	base: [
		"flex items-center whitespace-nowrap",
		"cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
	],
	variants: {
		isScreen: {
			true: "min-h-8 min-w-0 flex-1 justify-center rounded-8 text-caption-md whitespace-normal",
			false: "min-h-7 gap-1.5 border-b-2 px-2.5 text-label-md"
		},
		isSelected: {
			true: "text-text-primary",
			false: "text-text-secondary"
		}
	},
	compoundVariants: [
		{ isScreen: true, isSelected: true, class: "bg-bg-default" },
		{ isScreen: false, isSelected: true, class: "border-text-primary" },
		{ isScreen: false, isSelected: false, class: "border-transparent" }
	]
});

type ProjectViewTabProps = {
	idPrefix: string;
	view: ProjectView;
	isSelected: boolean;
	onSelect: (view: ProjectView) => void;
};

export function ProjectViewTab({ idPrefix, view, isSelected, onSelect }: ProjectViewTabProps) {
	const isScreen = usePresentation() === "screen";
	const Icon = VIEW_ICONS[view.id];

	const handleClick = () => {
		onSelect(view);
	};

	return (
		<button
			type="button"
			role="tab"
			id={toViewTabId(idPrefix, view)}
			aria-selected={isSelected}
			aria-controls={toViewPanelId(idPrefix)}
			tabIndex={isSelected ? 0 : -1}
			onClick={handleClick}
			className={projectViewTab({ isScreen, isSelected })}
		>
			{!isScreen && Icon && (
				<Icon aria-hidden className="text-text-tertiary" size={15} nonScalingStroke strokeWidth={1.6} />
			)}
			{view.label}
			{!isScreen && <span className="text-caption-md text-text-tertiary">{view.projects.length}</span>}
		</button>
	);
}
