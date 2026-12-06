export const durationMs = {
	fast: 120,
	base: 180,
	slow: 400
} as const;

export const EASE_OUT_POINTS = [0, 0, 0.2, 1] as const;

const [x1, y1, x2, y2] = EASE_OUT_POINTS;

export const easing = {
	out: `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`,
	move: "cubic-bezier(0.2, 0, 0, 1)"
} as const;

export type DurationName = keyof typeof durationMs;
export type EasingName = keyof typeof easing;
