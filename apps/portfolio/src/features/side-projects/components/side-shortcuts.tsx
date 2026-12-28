import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

import { SIDE_PROJECTS } from "../content/side-projects";

export function SideShortcuts() {
	return (
		<section className="@container flex flex-col gap-1">
			<div className="flex items-center justify-between gap-2">
				<h2 className="text-small-strong text-text-primary">사이드 프로젝트</h2>
				<Link
					to="/side"
					aria-label="사이드 프로젝트 모두 보기"
					className="flex min-h-6 items-center gap-0.5 rounded-6 text-caption-md text-text-secondary focus-visible:control-focus"
				>
					모두 보기
					<ChevronRight aria-hidden size={14} nonScalingStroke strokeWidth={2} />
				</Link>
			</div>
			<ul className="grid grid-cols-2 gap-x-2 gap-y-1 @xl:grid-cols-4">
				{SIDE_PROJECTS.toSorted((a, b) => a.order - b.order).map((project) => (
					<li key={project.slug}>
						<Link to={project.path} className="flex flex-col rounded-6 hover:bg-bg-subtle focus-visible:control-focus">
							<span className="text-label-md text-text-primary">{project.name}</span>
							<span className="text-caption-md text-text-secondary">{project.stack.slice(0, 2).join(", ")}</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
