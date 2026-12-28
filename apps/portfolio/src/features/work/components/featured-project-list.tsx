import { cn } from "@chan9yu/ui";
import { NavLink } from "react-router";

import { useAppAddress } from "../../../shared/hooks/use-app-address";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import { FEATURED_PROJECTS } from "../content/project-views";
import { ProductTag } from "./product-tag";

export function FeaturedProjectList() {
	const { search } = useAppAddress();
	const isScreen = usePresentation() === "screen";

	return (
		<section className="@container flex flex-col gap-2">
			<h2 className="text-h3-sm text-text-primary">대표 작업</h2>
			<ul className="grid gap-3 @xl:grid-cols-2">
				{FEATURED_PROJECTS.map((project) => (
					<li key={project.slug} className="min-w-0">
						<NavLink
							to={{ pathname: project.path, search: isScreen ? search : "" }}
							className={({ isActive }) =>
								cn(
									"flex h-full flex-col gap-1 rounded-12 border border-border-subtle bg-bg-default px-4 py-3 hover:bg-bg-subtle focus-visible:control-focus",
									isActive && "border-accent-default"
								)
							}
						>
							<span className="flex flex-wrap items-center justify-between gap-1 text-label-md text-text-primary">
								{project.name}
								<ProductTag slug={project.product} />
							</span>
							<strong className="text-h3-sm text-accent-default">{project.result}</strong>
							{project.headline && <span className="text-small-md text-text-secondary">{project.headline}</span>}
						</NavLink>
					</li>
				))}
			</ul>
		</section>
	);
}
