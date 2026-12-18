import { cn } from "@dev-blog/ui";

import { Tag } from "../../../shared/components/doc/tag";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { ProductMilestone } from "../content/products";

type ProductStoryProps = {
	milestones: readonly ProductMilestone[];
};

export function ProductStory({ milestones }: ProductStoryProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<dl className="flex flex-col gap-2.5">
			{milestones.map((milestone) => (
				<div key={milestone.key} className="flex items-start gap-3 py-0.5">
					<dt className={cn("flex shrink-0 py-0.5", isScreen ? "w-18" : "w-22")}>
						<Tag tone="gray">{milestone.key}</Tag>
					</dt>
					<dd className="min-w-0 flex-1 text-body-md text-text-primary">{milestone.text}</dd>
				</div>
			))}
		</dl>
	);
}
