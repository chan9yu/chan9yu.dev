export type SpinnerProps = { size?: "sm" | "md"; label?: string; inheritColor?: boolean };

export function Spinner({ size = "sm", label, inheritColor = false }: SpinnerProps) {
	const small = size === "sm";
	const diameter = small ? 16 : 24;
	const stroke = small ? 2 : 2.5;
	const radius = (diameter - stroke) / 2;

	return (
		<span role={label ? "status" : undefined} aria-label={label} aria-hidden={!label} className="inline-flex shrink-0">
			<svg
				aria-hidden
				width={diameter}
				height={diameter}
				fill="none"
				strokeWidth={stroke}
				className="motion-safe:animate-spin"
			>
				<circle cx="50%" cy="50%" r={radius} stroke="var(--color-border-default)" />
				<circle
					cx="50%"
					cy="50%"
					r={radius}
					pathLength={4}
					strokeDasharray="1 3"
					strokeLinecap="round"
					stroke={inheritColor ? "currentColor" : "var(--color-accent-default)"}
				/>
			</svg>
		</span>
	);
}
