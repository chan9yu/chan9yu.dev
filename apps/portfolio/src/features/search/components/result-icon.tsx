import { ArrowUpRight, FileText } from "lucide-react";

import type { SearchItem } from "../types/search";

type ResultIconProps = {
	item: SearchItem;
	size: number;
};

export function ResultIcon({ item, size }: ResultIconProps) {
	const Icon = item.target.kind === "route" ? FileText : ArrowUpRight;
	return <Icon aria-hidden className="shrink-0 text-text-secondary" size={size} nonScalingStroke />;
}
