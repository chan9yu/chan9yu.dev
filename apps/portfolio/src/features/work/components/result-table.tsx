import { ArrowRight } from "lucide-react";

import { DocTable } from "../../../shared/components/doc/doc-table";
import { usePresentation } from "../../../shared/lib/presentation";

interface ResultRow {
	item: string;
	before: string;
	after: string;
	basis: string;
}

const COLUMNS = ["항목", "고치기 전", "고친 뒤", "기준"];

type ResultListProps = {
	rows: readonly ResultRow[];
};

function ResultList({ rows }: ResultListProps) {
	return (
		<ul className="flex flex-col pt-1">
			{rows.map((row) => (
				<li key={row.item} className="border-border-subtle flex flex-col gap-0.5 border-t py-3">
					<span className="text-label-md text-text-primary">{row.item}</span>
					<span className="text-small-md flex items-center gap-1.5">
						<span className="text-text-secondary">{row.before}</span>
						<ArrowRight
							aria-hidden
							className="text-text-tertiary shrink-0"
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

type ResultTableProps = {
	rows: readonly ResultRow[];
};

export function ResultTable({ rows }: ResultTableProps) {
	if (usePresentation() === "screen") {
		return <ResultList rows={rows} />;
	}

	return (
		<DocTable
			columns={COLUMNS}
			rows={rows.map((row) => [
				row.item,
				<span className="text-text-secondary">{row.before}</span>,
				<span className="text-small-strong">{row.after}</span>,
				<span className="text-text-secondary">{row.basis}</span>
			])}
		/>
	);
}
