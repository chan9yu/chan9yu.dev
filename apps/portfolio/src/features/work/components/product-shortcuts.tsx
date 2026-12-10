import { cn } from "@dev-blog/ui";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

import folderRemoteView from "../../../shared/assets/svgs/folder-remote-view.svg";
import folderRemoteVs from "../../../shared/assets/svgs/folder-remotevs.svg";
import { PageLink } from "../../../shared/components/doc/page-link";
import type { ProductSlug } from "../content/products";
import { PRODUCTS, toProductPath } from "../content/products";
import type { Project } from "../content/projects";
import { PROJECTS, PROJECTS_BY_PRODUCT, toProjectPath } from "../content/projects";

const PRODUCT_FOLDER_ICONS: Record<ProductSlug, string> = { remotevs: folderRemoteVs, "remote-view": folderRemoteView };

type ReadmeProject = Project & { readmeLine: string };

function hasReadmeLine(project: Project): project is ReadmeProject {
	return project.readmeLine !== undefined;
}

const PRODUCT_SHORTCUTS = PRODUCTS.map((product) => {
	const projects = PROJECTS_BY_PRODUCT[product.slug];
	return { product, projectCount: projects.length, readmeProjects: projects.filter(hasReadmeLine) };
});

const HOME_WIDGET_PROJECTS = PROJECTS.filter(hasReadmeLine).filter((project) => project.onHomeWidget);

type ReadmeLinksProps = {
	projects: readonly ReadmeProject[];
};

function ReadmeLinks({ projects }: ReadmeLinksProps) {
	return (
		<ul>
			{projects.map((project) => (
				<li key={project.slug}>
					<PageLink to={toProjectPath(project)}>{project.readmeLine}</PageLink>
				</li>
			))}
		</ul>
	);
}

export function ProductShortcuts() {
	return (
		<div className="grid grid-cols-2 gap-8">
			{PRODUCT_SHORTCUTS.map(({ product, projectCount, readmeProjects }) => (
				<section key={product.slug} className="flex min-w-0 flex-col">
					<div className="flex items-center justify-between gap-2 pr-1 pl-2">
						<h2 className="flex items-center gap-2">
							<img src={PRODUCT_FOLDER_ICONS[product.slug]} alt="" className="size-5.5 drop-shadow-xs" />
							<span className="type-body-strong text-text-primary">{product.name}</span>
							<span className="text-caption-md text-text-tertiary">
								<span className="sr-only">프로젝트 </span>
								{projectCount}
								<span className="sr-only">개</span>
							</span>
						</h2>
						<Link
							to={toProductPath(product)}
							className={cn(
								"flex items-center gap-0.5 rounded-6",
								"text-caption-md text-text-secondary",
								"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
							)}
						>
							소개 보기
							<ChevronRight aria-hidden size={14} nonScalingStroke strokeWidth={2} />
						</Link>
					</div>
					<p className="pt-0.5 pb-2 pl-2 text-caption-md text-text-tertiary">
						{product.service}. {product.period}
					</p>
					<ReadmeLinks projects={readmeProjects} />
				</section>
			))}
		</div>
	);
}

export function HomeWidgetProjectLinks() {
	return (
		<div className="-ml-2">
			<ReadmeLinks projects={HOME_WIDGET_PROJECTS} />
		</div>
	);
}
