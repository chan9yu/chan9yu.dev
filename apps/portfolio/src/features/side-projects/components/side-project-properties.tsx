import { cn } from "@chan9yu/ui";
import { Calendar, Code, Flag, Link as LinkIcon, User, Users } from "lucide-react";

import { Property } from "../../../shared/components/doc/property";
import { PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { SideProject } from "../content/side-projects";

type SideProjectPropertiesProps = {
	project: SideProject;
};

export function SideProjectProperties({ project }: SideProjectPropertiesProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<>
			<PropertyList>
				{project.period && (
					<Property icon={Calendar} name="기간">
						{project.period}
					</Property>
				)}
				{project.team && (
					<Property icon={Users} name="팀">
						<span className="text-balance">{project.team}</span>
					</Property>
				)}
				{project.role && (
					<Property icon={User} name="역할">
						{project.role}
					</Property>
				)}
				{project.status && (
					<Property icon={Flag} name="상태">
						<span className="text-balance">{project.status}</span>
					</Property>
				)}
				<Property icon={Code} name="기술">
					{project.stack.map((skill) => (
						<Tag key={skill} tone="gray">
							{skill}
						</Tag>
					))}
				</Property>
				{project.links.length > 0 && (
					<Property icon={LinkIcon} name="링크">
						{project.links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								target="_blank"
								rel="noreferrer"
								className="wrap-anywhere underline underline-offset-4 focus-visible:control-focus"
							>
								{link.label}
							</a>
						))}
					</Property>
				)}
			</PropertyList>
			{project.highlights && project.highlights.length > 0 && (
				<dl className={cn("mt-4 flex rounded-16 bg-bg-subtle p-5", isScreen ? "flex-col gap-3" : "gap-5")}>
					{project.highlights.map(({ figure, caption }) => (
						<div
							key={caption}
							className={cn(
								"flex",
								isScreen
									? "flex-row-reverse items-center justify-end gap-3"
									: "flex-1 flex-col-reverse justify-end gap-1"
							)}
						>
							<dt className="text-caption-md text-text-secondary">{caption}</dt>
							<dd className={cn("type-figure-md text-accent-default", isScreen && "min-w-16 shrink-0")}>{figure}</dd>
						</div>
					))}
				</dl>
			)}
		</>
	);
}
