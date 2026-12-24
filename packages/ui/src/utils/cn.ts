import { clsx, createTV, extendTailwindMerge, type TWMergeConfig } from "tailwind-variants/config";

import { color, durationMs, easing, radiusPx, shadow, textStyle } from "../tokens";

const twMergeConfig = {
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
} satisfies TWMergeConfig;

const twMerge = extendTailwindMerge(twMergeConfig);

export const tv = createTV({ twMergeConfig });

export function cn(...inputs: Parameters<typeof clsx>) {
	return twMerge(clsx(inputs));
}
