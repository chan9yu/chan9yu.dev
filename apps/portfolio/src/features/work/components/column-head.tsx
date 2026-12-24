import type { LucideIcon } from "lucide-react";

type ColumnHeadProps = {
	icon: LucideIcon;
	label: string;
};

export function ColumnHead({ icon: Icon, label }: ColumnHeadProps) {
	return (
		<th scope="col" className="px-2 font-medium">
			<span className="flex items-center gap-1.5 text-caption-md text-text-tertiary">
				<Icon aria-hidden className="shrink-0" size={14} nonScalingStroke strokeWidth={1.6} />
				{label}
			</span>
		</th>
	);
}
