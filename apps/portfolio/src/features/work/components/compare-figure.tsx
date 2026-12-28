import { cn } from "@chan9yu/ui";

type CompareFigureProps = {
	caption: string;
	unit: string;
	before: { label: string; value: number };
	after: { label: string; value: number };
	note?: string;
};

export function CompareFigure({ caption, unit, before, after, note }: CompareFigureProps) {
	const scale = Math.max(Math.abs(before.value), Math.abs(after.value));

	return (
		<figure className="flex flex-col gap-2 pt-2.5">
			<div className="flex flex-col gap-5 rounded-16 bg-bg-subtle p-5">
				{[before, after].map((row) => (
					<div key={row.label} className="flex flex-col gap-2">
						<p className="flex flex-wrap items-baseline justify-between gap-x-3 text-small-md text-text-secondary">
							{row.label}
							<span className={cn("type-figure-md", row === after ? "text-accent-default" : "text-text-primary")}>
								{row.value}
								{unit}
							</span>
						</p>
						<div
							aria-hidden
							className={cn(
								"h-6 rounded-6",
								row === after ? "bg-accent-default" : "bg-data-before",
								row.value !== 0 && "min-w-px"
							)}
							style={{ width: `${scale === 0 ? 0 : (100 * Math.abs(row.value)) / scale}%` }}
						/>
					</div>
				))}
				{note && <p className="text-small-md text-text-secondary">{note}</p>}
			</div>
			<figcaption className="text-caption-md text-text-secondary">{caption}</figcaption>
		</figure>
	);
}
