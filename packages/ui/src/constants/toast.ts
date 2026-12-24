import type { Variants } from "motion/react";

import { durationMs, EASE_OUT_POINTS } from "../tokens/motion";

const ENTER_OFFSET_PX = 8;

export const TOAST_VARIANTS = {
	hidden: (shouldReduceMotion: boolean) => ({
		opacity: 0,
		y: shouldReduceMotion ? 0 : ENTER_OFFSET_PX
	}),
	visible: (shouldReduceMotion: boolean) => ({
		opacity: 1,
		y: 0,
		transition: {
			duration: shouldReduceMotion ? 0 : durationMs.base / 1000,
			ease: EASE_OUT_POINTS
		}
	}),
	exit: (shouldReduceMotion: boolean) => ({
		opacity: 0,
		y: shouldReduceMotion ? 0 : ENTER_OFFSET_PX,
		transition: {
			duration: shouldReduceMotion ? 0 : durationMs.fast / 1000,
			ease: EASE_OUT_POINTS
		}
	})
} satisfies Variants;
