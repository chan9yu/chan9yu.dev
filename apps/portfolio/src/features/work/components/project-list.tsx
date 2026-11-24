import { cn } from "@dev-blog/ui";
import { ChevronRight } from "lucide-react";
import { NavLink } from "react-router";

import { useAppAddress } from "../../../shared/lib/app-window";
import type { Project } from "../content/projects";
import { toProjectPath } from "../content/projects";

type ProjectListProps = {
	projects: readonly Project[];
};

export function ProjectList({ projects }: ProjectListProps) {
	const { search } = useAppAddress();

	return (
		<ul className="rounded-24 bg-bg-default flex flex-col">
			{projects.map((project) => (
				<li
					key={project.slug}
					className="border-border-subtle first:*:rounded-t-24 last:*:rounded-b-24 border-t first:border-t-0"
				>
					<NavLink
						to={{ pathname: toProjectPath(project), search }}
						className={({ isActive }) =>
							cn(
								"focus-visible:outline-focus-ring flex items-center gap-2 py-3 pr-3 pl-4 focus-visible:outline-2 focus-visible:outline-offset-2",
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
							className="text-text-tertiary shrink-0"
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
