export const durationMs = {
	fast: 120,
	base: 180,
	slow: 400
} as const;

export const easing = {
	out: "cubic-bezier(0, 0, 0.2, 1)",
	move: "cubic-bezier(0.2, 0, 0, 1)"
} as const;

export type DurationName = keyof typeof durationMs;
export type EasingName = keyof typeof easing;
