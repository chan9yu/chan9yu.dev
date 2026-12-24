import { cn } from "@dev-blog/ui";
import { ArrowUpRight, Calendar, Code, Link as LinkIcon, User } from "lucide-react";

import { Property } from "../../../shared/components/doc/property";
import { PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import type { Product } from "../content/products";

type ProductPropertiesProps = {
	product: Product;
};

export function ProductProperties({ product }: ProductPropertiesProps) {
	return (
		<PropertyList>
			<Property icon={Calendar} name="기간">
				{product.period}
			</Property>
			<Property icon={User} name="맡은 일">
				{product.role}
			</Property>
			<Property icon={Code} name="기술">
				{product.stack.map((skill) => (
					<Tag key={skill} tone="gray">
						{skill}
					</Tag>
				))}
			</Property>
			<Property icon={LinkIcon} name="제품 페이지">
				<a
					href={product.site.href}
					target="_blank"
					rel="noreferrer"
					className={cn(
						"inline-flex items-center gap-1.5 rounded-6",
						"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
					)}
				>
					<span className="underline">{product.site.label}</span>
					<ArrowUpRight aria-hidden className="text-text-tertiary" size={14} nonScalingStroke strokeWidth={2} />
				</a>
			</Property>
		</PropertyList>
	);
}
