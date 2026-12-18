import { cn } from "@dev-blog/ui";
import { ChevronRight } from "lucide-react";
import { NavLink } from "react-router";

import { useAppAddress } from "../../../shared/hooks/use-app-address";
import type { Project } from "../content/projects";
import { toProjectPath } from "../content/projects";

type ProjectListProps = {
	projects: readonly Project[];
};

export function ProjectList({ projects }: ProjectListProps) {
	const { search } = useAppAddress();

	return (
		<ul className="flex flex-col rounded-24 bg-bg-default">
			{projects.map((project) => (
				<li
					key={project.slug}
					className="border-t border-border-subtle first:border-t-0 first:*:rounded-t-24 last:*:rounded-b-24"
				>
					<NavLink
						to={{ pathname: toProjectPath(project), search }}
						className={({ isActive }) =>
							cn(
								"flex items-center gap-2 py-3 pr-3 pl-4",
								"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
								isActive && "bg-accent-subtle"
							)
						}
					>
						<span className="flex min-w-0 flex-1 flex-col gap-0.5">
							<span className="text-small-strong text-text-primary">{project.name}</span>
							<span className="text-caption-md text-text-secondary">{project.result}</span>
						</span>
						<ChevronRight
							aria-hidden
							className="shrink-0 text-text-tertiary"
							size={16}
							nonScalingStroke
							strokeWidth={2}
						/>
					</NavLink>
				</li>
			))}
		</ul>
	);
}
