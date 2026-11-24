import type { LucideIcon } from "lucide-react";
import { FileText, Gauge, Star, Tag as TagIcon, Type } from "lucide-react";
import { Link } from "react-router";

import type { Project } from "../content/projects";
import { toProjectFileName, toProjectPath } from "../content/projects";
import { ProductTag } from "./product-tag";

type ColumnHeadProps = {
	icon: LucideIcon;
	label: string;
};

function ColumnHead({ icon: Icon, label }: ColumnHeadProps) {
	return (
		<th scope="col" className="px-2 font-medium">
			<span className="text-caption-md text-text-tertiary flex items-center gap-1.5">
				<Icon aria-hidden className="shrink-0" size={14} nonScalingStroke strokeWidth={1.6} />
				{label}
			</span>
		</th>
	);
}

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
				<tr className="border-border-subtle h-8.5 border-b">
					<ColumnHead icon={Type} label="이름" />
					<ColumnHead icon={Gauge} label="결과" />
					<ColumnHead icon={TagIcon} label="제품" />
					<th scope="col" className="text-caption-md text-text-tertiary px-2 text-center font-medium">
						대표
					</th>
				</tr>
			</thead>
			<tbody>
				{projects.map((project) => (
					<tr key={project.slug} className="border-border-subtle relative h-9.5 border-b">
						<td className="px-2">
							<Link
								to={toProjectPath(project)}
								className="text-label-md text-text-primary focus-visible:after:outline-focus-ring flex items-center gap-2 whitespace-nowrap after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2"
							>
								<FileText
									aria-hidden
									className="text-text-tertiary shrink-0"
									size={16}
									nonScalingStroke
									strokeWidth={1.6}
								/>
								<span className="truncate">{toProjectFileName(project)}</span>
							</Link>
						</td>
						<td className="text-small-md text-text-secondary truncate px-2">{project.result}</td>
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
