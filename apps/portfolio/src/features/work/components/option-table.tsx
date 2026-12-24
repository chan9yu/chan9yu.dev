import { Tag } from "../../../shared/components/doc/tag";
import type { OptionRow } from "../types/table";
import { DocTable } from "./doc-table";

type OptionTableProps = {
	rows: readonly OptionRow[];
};

export function OptionTable({ rows }: OptionTableProps) {
	return (
		<DocTable
			columns={["방법", "결과", "판단"]}
			rows={rows.map((row) => [
				<span className="text-small-strong">{row.method}</span>,
				<span className="text-text-secondary">{row.result}</span>,
				<Tag tone={row.verdict === "선택" ? "accent" : "gray"}>{row.verdict}</Tag>
			])}
		/>
	);
}
