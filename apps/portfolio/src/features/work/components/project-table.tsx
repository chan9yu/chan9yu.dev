import { cn } from "@dev-blog/ui";
import { FileText, Gauge, Star, Tag as TagIcon, Type } from "lucide-react";
import { Link } from "react-router";

import type { Project } from "../content/projects";
import { toProjectFileName, toProjectPath } from "../content/projects";
import { ColumnHead } from "./column-head";
import { ProductTag } from "./product-tag";

type ProjectTableProps = {
	projects: readonly Project[];
};

export function ProjectTable({ projects }: ProjectTableProps) {
	return (
		<table className="w-full table-fixed border-collapse text-left">
			<colgroup>
				<col className="w-79" />
				<col />
				<col className="w-37" />
				<col className="w-17" />
			</colgroup>
			<thead>
				<tr className="h-8.5 border-b border-border-subtle">
					<ColumnHead icon={Type} label="이름" />
					<ColumnHead icon={Gauge} label="결과" />
					<ColumnHead icon={TagIcon} label="제품" />
					<th scope="col" className="px-2 text-center text-caption-md font-medium text-text-tertiary">
						대표
					</th>
				</tr>
			</thead>
			<tbody>
				{projects.map((project) => (
					<tr key={project.slug} className="relative h-9.5 border-b border-border-subtle">
						<td className="px-2">
							<Link
								to={toProjectPath(project)}
								className={cn(
									"flex items-center gap-2",
									"text-label-md whitespace-nowrap text-text-primary",
									"after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2",
									"focus-visible:after:outline-offset-2 focus-visible:after:outline-focus-ring"
								)}
							>
								<FileText
									aria-hidden
									className="shrink-0 text-text-tertiary"
									size={16}
									nonScalingStroke
									strokeWidth={1.6}
								/>
								<span className="truncate">{toProjectFileName(project)}</span>
							</Link>
						</td>
						<td className="truncate px-2 text-small-md text-text-secondary">{project.result}</td>
						<td className="px-2">
							<ProductTag slug={project.product} />
						</td>
						<td className="px-2">
							{project.featured && (
								<span className="flex justify-center">
									<Star
										aria-hidden
										className="fill-accent-default text-accent-default"
										size={15}
										nonScalingStroke
										strokeWidth={1.6}
									/>
									<span className="sr-only">대표 프로젝트</span>
								</span>
							)}
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
