import { cn } from "@dev-blog/ui";

import { usePresentation } from "../../../shared/lib/presentation";

interface TransferSegment {
	label: string;
	kb: number;
	tone: "before" | "before-soft" | "after";
}

interface TransferBar {
	label: string;
	totalKb: number;
	note: string;
	segments: readonly TransferSegment[];
}

const SEGMENT_TONE: Record<TransferSegment["tone"], string> = {
	before: "bg-data-before",
	"before-soft": "bg-data-before-soft",
	after: "bg-accent-default"
};

function formatKilobytes(kb: number) {
	return `${kb.toLocaleString("ko-KR")}KB`;
}

type TransferRowProps = {
	bar: TransferBar;
	scaleKb: number;
	isResult: boolean;
	isScreen: boolean;
};

function TransferRow({ bar, scaleKb, isResult, isScreen }: TransferRowProps) {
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
						className={cn("rounded-6 min-w-0.75", SEGMENT_TONE[segment.tone])}
						style={{ width: `${(segment.kb / scaleKb) * 100}%` }}
					/>
				))}
			</div>
			<ul className="flex flex-wrap gap-x-4 gap-y-1">
				{bar.segments.map((segment) => (
					<li key={segment.label} className="text-caption-md text-text-secondary flex items-center gap-1.5">
						<span aria-hidden className={cn("size-2 rounded-xs", SEGMENT_TONE[segment.tone])} />
						{segment.label} {formatKilobytes(segment.kb)}
					</li>
				))}
			</ul>
		</div>
	);
}

type TransferFigureProps = {
	caption: string;
	before: TransferBar;
	after: TransferBar;
};

export function TransferFigure({ caption, before, after }: TransferFigureProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<figure className="flex flex-col gap-2 pt-2.5">
			<div
				className={cn("bg-bg-subtle flex flex-col", isScreen ? "rounded-16 gap-6 px-4 py-5" : "rounded-24 gap-8 p-10")}
			>
				<TransferRow bar={before} scaleKb={before.totalKb} isResult={false} isScreen={isScreen} />
				<TransferRow bar={after} scaleKb={before.totalKb} isResult isScreen={isScreen} />
			</div>
			<figcaption className="text-caption-md text-text-tertiary">{caption}</figcaption>
		</figure>
	);
}
