import { cn } from "@dev-blog/ui";

import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { TransferBar } from "../types/transfer";
import { TransferRow } from "./transfer-row";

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
				className={cn("flex flex-col bg-bg-subtle", isScreen ? "gap-6 rounded-16 px-4 py-5" : "gap-8 rounded-24 p-10")}
			>
				<TransferRow bar={before} scaleKb={before.totalKb} isResult={false} isScreen={isScreen} />
				<TransferRow bar={after} scaleKb={before.totalKb} isResult isScreen={isScreen} />
			</div>
			<figcaption className="text-caption-md text-text-tertiary">{caption}</figcaption>
		</figure>
	);
}
