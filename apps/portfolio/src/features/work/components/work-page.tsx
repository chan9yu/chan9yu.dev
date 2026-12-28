import { cn } from "@chan9yu/ui";
import { useId } from "react";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import { formatCareerLength } from "../../../shared/lib/career";
import { profile } from "../../../shared/lib/profile";
import { PROJECT_GROUPS } from "../content/project-views";
import { useProjectView } from "../hooks/use-project-view";
import { toViewPanelId, toViewTabId } from "../utils/view-tab-ids";
import { FeaturedProjectList } from "./featured-project-list";
import { ProductShortcuts } from "./product-shortcuts";
import { ProjectList } from "./project-list";
import { ProjectTable } from "./project-table";
import { ProjectViewTabs } from "./project-view-tabs";

export function WorkPage() {
	const isScreen = usePresentation() === "screen";
	const idPrefix = useId();
	const { view, selectView } = useProjectView();
	const isProduct = view.id !== "all" && view.id !== "featured";

	return (
		<div className={cn("@container flex flex-col gap-4 break-keep", isScreen ? "px-4 pt-1 pb-6" : "px-12 py-5")}>
			<header className="flex flex-wrap items-center gap-3">
				{!isScreen && (
					<>
						<AppIcon name="folder-rsupport" size={40} />
						<h1 className="text-h1-md text-text-primary">{profile.company}</h1>
					</>
				)}
				<p className="text-small-md text-text-secondary">
					{profile.position} {formatCareerLength(profile.joined, new Date())}
				</p>
			</header>
			<ProductShortcuts shouldShowProjects={false} />
			<ProjectViewTabs idPrefix={idPrefix} selected={view} onSelect={selectView} />
			<div
				role="tabpanel"
				id={toViewPanelId(idPrefix)}
				aria-labelledby={toViewTabId(idPrefix, view)}
				className="flex flex-col gap-6"
			>
				{isProduct && (isScreen ? <ProjectList projects={view.projects} /> : <ProjectTable projects={view.projects} />)}
				{!isProduct && <FeaturedProjectList />}
				{view.id === "all" &&
					PROJECT_GROUPS.map((group) => (
						<section key={group.title} className="flex flex-col gap-2">
							<h2 className="text-h3-sm text-text-primary">{group.title}</h2>
							<ProjectList projects={group.projects} />
						</section>
					))}
			</div>
		</div>
	);
}
