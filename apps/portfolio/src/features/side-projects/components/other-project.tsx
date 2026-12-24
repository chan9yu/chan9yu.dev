import { cn } from "@dev-blog/ui";
import { ArrowUpRight } from "lucide-react";

import { Tag } from "../../../shared/components/doc/tag";
import type { SideProject } from "../content/side-projects";

type OtherProjectProps = {
	project: SideProject;
	isScreen: boolean;
};

export function OtherProject({ project, isScreen }: OtherProjectProps) {
	return (
		<article
			className={cn(
				"flex flex-col gap-1.5",
				isScreen ? "rounded-24 bg-bg-default p-5" : "border-t border-border-subtle py-4"
			)}
		>
			<div className="flex items-center justify-between gap-3">
				<h3 className="shrink-0 type-body-strong text-text-primary">{project.name}</h3>
				<a
					href={project.link.href}
					target="_blank"
					rel="noreferrer"
					className={cn(
						"flex min-w-0 items-center gap-0.5 rounded-6",
						"text-small-md text-text-secondary",
						"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
					)}
				>
					<span className="truncate underline">{project.link.label}</span>
					<ArrowUpRight aria-hidden className="shrink-0" size={14} nonScalingStroke />
				</a>
			</div>
			<p className="text-small-md text-text-secondary">{project.description}</p>
			<div className="flex flex-wrap gap-1.5 pt-1">
				{project.tags.map((tag) => (
					<Tag key={tag} tone="gray">
						{tag}
					</Tag>
				))}
			</div>
		</article>
	);
}
