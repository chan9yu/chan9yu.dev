import { ArrowRight } from "lucide-react";

import type { ResultRow } from "../types/table";

type ResultListProps = {
	rows: readonly ResultRow[];
};

export function ResultList({ rows }: ResultListProps) {
	return (
		<ul className="flex flex-col pt-1">
			{rows.map((row) => (
				<li key={row.item} className="flex flex-col gap-0.5 border-t border-border-subtle py-3">
					<span className="text-label-md text-text-primary">{row.item}</span>
					<span className="flex items-center gap-1.5 text-small-md">
						<span className="text-text-secondary">{row.before}</span>
						<ArrowRight
							aria-hidden
							className="shrink-0 text-text-tertiary"
							size={14}
							nonScalingStroke
							strokeWidth={2}
						/>
						<span className="sr-only">에서</span>
						<span className="text-small-strong text-text-primary">{row.after}</span>
					</span>
					<span className="text-caption-md text-text-tertiary">{row.basis}</span>
				</li>
			))}
		</ul>
	);
}
