import { cn } from "@dev-blog/ui";
import { useEffect, useState } from "react";

import { isPixelCursorShown, isPixelLit, PIXEL_CELLS, PIXEL_LAST_STEP, PIXEL_STEP_MS } from "../utils/pixel-frames";

export function PixelAnimation() {
	const [step, setStep] = useState(() =>
		window.matchMedia("(prefers-reduced-motion: reduce)").matches ? PIXEL_LAST_STEP : 0
	);
	const isDone = step >= PIXEL_LAST_STEP;

	useEffect(() => {
		if (isDone) {
			return;
		}

		const timer = window.setTimeout(() => setStep((previous) => previous + 1), PIXEL_STEP_MS);

		return () => window.clearTimeout(timer);
	}, [isDone, step]);

	return (
		<div role="img" aria-label="코드 기호를 그리는 도트 애니메이션" className="mt-1.5 flex items-end gap-1.5">
			<div aria-hidden className="grid grid-cols-17 gap-0.5">
				{PIXEL_CELLS.map((cell) => (
					<span key={cell.key} className={cn("size-2.25 rounded-xs", isPixelLit(cell, step) && "bg-terminal-accent")} />
				))}
			</div>
			<span
				aria-hidden
				className={cn("h-2.25 w-4 rounded-xs bg-terminal-text", !isPixelCursorShown(step) && "invisible")}
			/>
		</div>
	);
}
