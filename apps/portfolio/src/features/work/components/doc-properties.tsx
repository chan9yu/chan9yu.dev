import { Box, Calendar, Code, Gauge, Percent, Star, User } from "lucide-react";

import { Property } from "../../../shared/components/doc/property";
import { PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import type { Project } from "../content/projects";
import { ProductTag } from "./product-tag";

type DocPropertiesProps = {
	project: Project;
};

export function DocProperties({ project }: DocPropertiesProps) {
	const { writeup } = project;

	if (writeup === undefined) {
		return (
			<PropertyList>
				<Property icon={Box} name="제품">
					<ProductTag slug={project.product} />
				</Property>
				<Property icon={Gauge} name="결과">
					{project.result}
				</Property>
				{project.featured && (
					<Property icon={Star} name="대표">
						<Star
							aria-hidden
							className="fill-accent-default text-accent-default"
							size={15}
							nonScalingStroke
							strokeWidth={1.6}
						/>
						<span className="sr-only">대표 프로젝트</span>
					</Property>
				)}
			</PropertyList>
		);
	}

	return (
		<PropertyList>
			<Property icon={Box} name="제품">
				<ProductTag slug={project.product} />
				{writeup.productDetail}
			</Property>
			{writeup.period && (
				<Property icon={Calendar} name="기간">
					{writeup.period}
				</Property>
			)}
			<Property icon={User} name="역할">
				{writeup.role}
			</Property>
			{writeup.contribution && (
				<Property icon={Percent} name="기여 범위">
					{writeup.contribution}
				</Property>
			)}
			<Property icon={Code} name="기술">
				{writeup.stack.map((skill) => (
					<Tag key={skill} tone="gray">
						{skill}
					</Tag>
				))}
			</Property>
			<Property icon={Gauge} name="측정">
				{writeup.measures.map((measure) => (
					<Tag key={measure} tone="gray">
						{measure}
					</Tag>
				))}
			</Property>
		</PropertyList>
	);
}
