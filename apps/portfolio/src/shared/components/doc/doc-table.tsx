import type { ReactNode } from "react";

import { usePresentation } from "../../lib/presentation";

type TableRow = readonly ReactNode[];

type StackedRowProps = {
	row: TableRow;
	columnCount: number;
};

function StackedRow({ row, columnCount }: StackedRowProps) {
	const [firstCell, ...remainingCells] = row;
	const hasTrailingCell = columnCount > 2;
	const trailingCell = hasTrailingCell ? remainingCells.at(-1) : null;
	const detailCells = hasTrailingCell ? remainingCells.slice(0, -1) : remainingCells;

	return (
		<li className="border-border-subtle flex flex-col gap-1 border-t py-3">
			<div className="flex items-center justify-between gap-2">
				<span className="text-small-strong text-text-primary">{firstCell}</span>
				{trailingCell}
			</div>
			{detailCells.map((cell, index) => (
				<p key={index} className="text-small-md text-text-secondary">
					{cell}
				</p>
			))}
		</li>
	);
}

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
				<tr className="border-border-subtle border-y">
					{columns.map((column) => (
						<th key={column} scope="col" className="text-caption-md text-text-tertiary px-2 py-2">
							{column}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{rows.map((row, rowIndex) => (
					<tr key={rowIndex} className="border-border-subtle border-b last:border-b-0">
						{row.map((cell, cellIndex) => (
							<td key={cellIndex} className="text-small-md text-text-primary px-2 py-2.5 align-top">
								{cell}
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}
