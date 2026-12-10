import { cn } from "@dev-blog/ui";
import { Link } from "react-router";

import { useAppAddress } from "../../../shared/lib/app-window";
import { usePresentation } from "../../../shared/lib/presentation";
import type { Project } from "../content/projects";
import { toProjectDocTitle, toProjectPath } from "../content/projects";

type DocNeighborsProps = {
	previous: Project | undefined;
	next: Project | undefined;
};

export function DocNeighbors({ previous, next }: DocNeighborsProps) {
	const { search } = useAppAddress();
	const isScreen = usePresentation() === "screen";
	const cardClass = isScreen ? "rounded-24 bg-bg-default p-5" : "rounded-12 border-border-default border px-4 py-3.5";

	function renderNeighbor(project: Project, label: string, column: string) {
		return (
			<Link
				to={{ pathname: toProjectPath(project), search: isScreen ? search : "" }}
				className={cn(
					"flex flex-col gap-1 break-keep",
					"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
					cardClass,
					column
				)}
			>
				<span className="text-caption-md text-text-tertiary">{label}</span>
				<span className="text-label-md text-text-primary">{toProjectDocTitle(project)}</span>
			</Link>
		);
	}

	return (
		<nav
			aria-label="이전 문서와 다음 문서"
			className={isScreen ? "flex flex-col gap-3.5" : "grid grid-cols-2 items-start gap-4 pt-10"}
		>
			{previous && renderNeighbor(previous, "이전 문서", "col-start-1")}
			{next && renderNeighbor(next, "다음 문서", "col-start-2")}
		</nav>
	);
}
