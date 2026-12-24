import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { ResultRow } from "../types/table";
import { DocTable } from "./doc-table";
import { ResultList } from "./result-list";

type ResultTableProps = {
	rows: readonly ResultRow[];
};

export function ResultTable({ rows }: ResultTableProps) {
	if (usePresentation() === "screen") {
		return <ResultList rows={rows} />;
	}

	return (
		<DocTable
			columns={["항목", "고치기 전", "고친 뒤", "기준"]}
			rows={rows.map((row) => [
				row.item,
				<span className="text-text-secondary">{row.before}</span>,
				<span className="text-small-strong">{row.after}</span>,
				<span className="text-text-secondary">{row.basis}</span>
			])}
		/>
	);
}
