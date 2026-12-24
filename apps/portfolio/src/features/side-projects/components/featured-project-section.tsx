import { cn } from "@dev-blog/ui";
import { Code, Flag } from "lucide-react";

import { Property } from "../../../shared/components/doc/property";
import { PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import { featuredProject } from "../content/side-projects";

type FeaturedProjectSectionProps = {
	isScreen: boolean;
};

export function FeaturedProjectSection({ isScreen }: FeaturedProjectSectionProps) {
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
