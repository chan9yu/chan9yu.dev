import type { TableRow } from "../types/table";

type StackedRowProps = {
	row: TableRow;
	columnCount: number;
};

export function StackedRow({ row, columnCount }: StackedRowProps) {
	const [firstCell, ...remainingCells] = row;
	const hasTrailingCell = columnCount > 2;
	const trailingCell = hasTrailingCell ? remainingCells.at(-1) : null;
	const detailCells = hasTrailingCell ? remainingCells.slice(0, -1) : remainingCells;

	return (
		<li className="flex flex-col gap-1 border-t border-border-subtle py-3">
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
