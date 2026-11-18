import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

import { color, durationMs, easing, radiusPx, shadow, textStyle } from "../tokens";

const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			color: Object.keys(color.light),
			text: Object.keys(textStyle),
			radius: Object.keys(radiusPx),
			shadow: Object.keys(shadow),
			ease: Object.keys(easing)
		},
		classGroups: {
			duration: [{ duration: Object.keys(durationMs) }],
			"border-w": [{ border: ["1.5"] }]
		}
	}
});

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
