import { cn } from "@dev-blog/ui";
import { ArrowUpRight, Code, Flag } from "lucide-react";

import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { DocSection } from "../../../shared/components/doc/doc-section";
import { PageHeader } from "../../../shared/components/doc/page-header";
import { Property, PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import { usePresentation } from "../../../shared/lib/presentation";
import { featuredProject, otherProjects, type SideProject } from "../content/side-projects";

type FeaturedProjectSectionProps = {
	isScreen: boolean;
};

function FeaturedProjectSection({ isScreen }: FeaturedProjectSectionProps) {
	return (
		<section className={cn("flex flex-col", isScreen ? "rounded-24 bg-bg-default p-5" : "pt-7")}>
			<div className="flex flex-col gap-2.5 text-text-primary">
				<h2 className={isScreen ? "text-h3-sm" : "text-h3-md"}>{featuredProject.name}</h2>
				<p className="text-body-md">{featuredProject.description}</p>
			</div>
			<PropertyList>
				<Property icon={Flag} name="상태">
					{isScreen ? featuredProject.status : <Tag tone="gray">{featuredProject.status}</Tag>}
				</Property>
				<Property icon={Code} name="기술">
					{featuredProject.stack.map((skill) => (
						<Tag key={skill} tone="gray">
							{skill}
						</Tag>
					))}
				</Property>
			</PropertyList>
			<ul className="flex gap-3 pt-4.5">
				{featuredProject.screenshots.map((screenshot) => (
					<li key={screenshot.src} className="max-w-31.5 flex-1">
						<img
							src={screenshot.src}
							alt={screenshot.alt}
							loading="lazy"
							className="aspect-110/239 w-full rounded-store-screenshot object-cover"
						/>
					</li>
				))}
			</ul>
		</section>
	);
}

type OtherProjectProps = {
	project: SideProject;
	isScreen: boolean;
};

function OtherProject({ project, isScreen }: OtherProjectProps) {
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

export default function SideProjectsPage() {
	const isScreen = usePresentation() === "screen";
	const projects = otherProjects.map((project) => (
		<OtherProject key={project.name} project={project} isScreen={isScreen} />
	));

	return (
		<DocFrame measure="wide">
			{!isScreen && <PageHeader icon="side-projects" title="사이드 프로젝트" />}
			<FeaturedProjectSection isScreen={isScreen} />
			{isScreen ? (
				<section className="flex flex-col gap-3.5">
					<h2 className="sr-only">다른 프로젝트</h2>
					{projects}
				</section>
			) : (
				<DocSection title="다른 프로젝트">
					<div className="flex flex-col">{projects}</div>
				</DocSection>
			)}
		</DocFrame>
	);
}
