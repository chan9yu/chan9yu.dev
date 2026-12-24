import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { TableRow } from "../types/table";
import { StackedRow } from "./stacked-row";

type DocTableProps = {
	columns: readonly string[];
	rows: readonly TableRow[];
};

export function DocTable({ columns, rows }: DocTableProps) {
	const presentation = usePresentation();

	if (presentation === "screen") {
		return (
			<ul className="flex flex-col pt-1">
				{rows.map((row, index) => (
					<StackedRow key={index} row={row} columnCount={columns.length} />
				))}
			</ul>
		);
	}

	return (
		<table className="w-full border-collapse text-left">
			<thead>
				<tr className="border-y border-border-subtle">
					{columns.map((column) => (
						<th key={column} scope="col" className="px-2 py-2 text-caption-md text-text-tertiary">
							{column}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{rows.map((row, rowIndex) => (
					<tr key={rowIndex} className="border-b border-border-subtle last:border-b-0">
						{row.map((cell, cellIndex) => (
							<td key={cellIndex} className="px-2 py-2.5 align-top text-small-md text-text-primary">
								{cell}
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}
