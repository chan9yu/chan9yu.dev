import type { Ref } from "react";

export type ProgressBarProps = { value: number; label: string; ref?: Ref<HTMLDivElement> };

export function ProgressBar({ value, label, ref }: ProgressBarProps) {
	const ratio = Math.min(1, Math.max(0, value));

	return (
		<div
			ref={ref}
			role="progressbar"
			aria-label={label}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={Math.round(ratio * 100)}
			className="h-0.75 w-full bg-bg-muted"
		>
			<div
				className="h-full origin-left bg-accent-default"
				style={{ transform: `scaleX(var(--progress, ${ratio}))` }}
			/>
		</div>
	);
}
