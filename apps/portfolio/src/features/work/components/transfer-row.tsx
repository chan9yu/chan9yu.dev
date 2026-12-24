import { cn, tv } from "@dev-blog/ui";

import type { TransferBar } from "../types/transfer";
import { formatKilobytes } from "../utils/format-kilobytes";

const transferSegment = tv({
	slots: {
		bar: "min-w-0.75 rounded-6",
		dot: "size-2 rounded-xs"
	},
	variants: {
		tone: {
			before: {
				bar: "bg-data-before",
				dot: "bg-data-before"
			},
			"before-soft": {
				bar: "bg-data-before-soft",
				dot: "bg-data-before-soft"
			},
			after: {
				bar: "bg-accent-default",
				dot: "bg-accent-default"
			}
		}
	}
});

type TransferRowProps = {
	bar: TransferBar;
	scaleKb: number;
	isResult: boolean;
	isScreen: boolean;
};

export function TransferRow({ bar, scaleKb, isResult, isScreen }: TransferRowProps) {
	return (
		<div className="flex flex-col gap-3">
			<p className={cn("flex whitespace-nowrap", isScreen ? "flex-col gap-0.5" : "items-baseline gap-3.5")}>
				<span className="text-caption-md text-text-secondary">{bar.label}</span>
				<span
					className={cn(
						isScreen ? "type-figure-md" : "type-figure-lg",
						isResult ? "text-accent-default" : "text-text-primary"
					)}
				>
					{formatKilobytes(bar.totalKb)}
				</span>
				<span className="text-small-md text-text-secondary">{bar.note}</span>
			</p>
			<div aria-hidden className={cn("flex gap-0.5", isScreen ? "h-7" : "h-9")}>
				{bar.segments.map((segment) => (
					<span
						key={segment.label}
						className={transferSegment({ tone: segment.tone }).bar()}
						style={{ width: `${(segment.kb / scaleKb) * 100}%` }}
					/>
				))}
			</div>
			<ul className="flex flex-wrap gap-x-4 gap-y-1">
				{bar.segments.map((segment) => (
					<li key={segment.label} className="flex items-center gap-1.5 text-caption-md text-text-secondary">
						<span aria-hidden className={transferSegment({ tone: segment.tone }).dot()} />
						{segment.label} {formatKilobytes(segment.kb)}
					</li>
				))}
			</ul>
		</div>
	);
}
