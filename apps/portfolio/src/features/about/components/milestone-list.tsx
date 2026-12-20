import { cn } from "@dev-blog/ui";

import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { Milestone } from "../content/about";

type MilestoneListProps = {
	milestones: readonly Milestone[];
};

export function MilestoneList({ milestones }: MilestoneListProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<ul className="flex flex-col pt-0.5">
			{milestones.map((milestone) => (
				<li
					key={`${milestone.period} ${milestone.name}`}
					className={cn(
						"flex border-t border-border-subtle",
						isScreen ? "flex-col gap-0.5 py-3" : "items-start gap-4 py-2.5"
					)}
				>
					<span className={cn("text-caption-md text-text-tertiary", !isScreen && "w-37.5 shrink-0 py-0.5")}>
						{milestone.period}
					</span>
					<span className={cn("text-label-md text-text-primary", !isScreen && "w-50 shrink-0 py-0.5")}>
						{milestone.name}
					</span>
					<span className={cn("text-small-md text-text-secondary", !isScreen && "min-w-0 flex-1")}>
						{milestone.detail}
					</span>
				</li>
			))}
		</ul>
	);
}
