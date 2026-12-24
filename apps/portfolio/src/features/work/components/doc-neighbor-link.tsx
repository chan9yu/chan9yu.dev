import { cn } from "@dev-blog/ui";
import { Link } from "react-router";

import { useAppAddress } from "../../../shared/hooks/use-app-address";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { Project } from "../content/projects";
import { toProjectDocTitle, toProjectPath } from "../content/projects";

type DocNeighborLinkProps = {
	project: Project;
	label: string;
	className: string;
};

export function DocNeighborLink({ project, label, className }: DocNeighborLinkProps) {
	const { search } = useAppAddress();
	const isScreen = usePresentation() === "screen";

	return (
		<Link
			to={{ pathname: toProjectPath(project), search: isScreen ? search : "" }}
			className={cn(
				"flex flex-col gap-1 break-keep",
				"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
				isScreen ? "rounded-24 bg-bg-default p-5" : "rounded-12 border border-border-default px-4 py-3.5",
				className
			)}
		>
			<span className="text-caption-md text-text-tertiary">{label}</span>
			<span className="text-label-md text-text-primary">{toProjectDocTitle(project)}</span>
		</Link>
	);
}
