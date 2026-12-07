"use client";

import { AnimatePresence, LazyMotion, useReducedMotion, type Variants } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

import { durationMs, EASE_OUT_POINTS } from "../../tokens/motion";
import { cn } from "../../utils/cn";

async function loadMotionFeatures() {
	const { domAnimation } = await import("motion/react");
	return domAnimation;
}

const ENTER_OFFSET_PX = 8;

const TOAST_VARIANTS = {
	hidden: (reduced: boolean) => ({
		opacity: 0,
		y: reduced ? 0 : ENTER_OFFSET_PX
	}),
	visible: (reduced: boolean) => ({
		opacity: 1,
		y: 0,
		transition: {
			duration: reduced ? 0 : durationMs.base / 1000,
			ease: EASE_OUT_POINTS
		}
	}),
	exit: (reduced: boolean) => ({
		opacity: 0,
		y: reduced ? 0 : ENTER_OFFSET_PX,
		transition: {
			duration: reduced ? 0 : durationMs.fast / 1000,
			ease: EASE_OUT_POINTS
		}
	})
} satisfies Variants;

export type ToastProps = {
	open: boolean;
	message: string;
	icon?: ReactNode;
};

export function Toast({ open, message, icon }: ToastProps) {
	const reduced = useReducedMotion() === true;

	return (
		<div role="status" aria-live="polite" aria-atomic="true">
			<LazyMotion features={loadMotionFeatures} strict>
				<AnimatePresence custom={reduced}>
					{open && (
						<m.div
							key="toast"
							custom={reduced}
							variants={TOAST_VARIANTS}
							initial="hidden"
							animate="visible"
							exit="exit"
							className={cn(
								"inline-flex items-center gap-2 px-5 py-3",
								"rounded-full bg-bg-inverse",
								"text-small-strong text-text-inverse"
							)}
						>
							{icon && (
								<span aria-hidden className="size-4 shrink-0 *:size-full">
									{icon}
								</span>
							)}
							{message}
						</m.div>
					)}
				</AnimatePresence>
			</LazyMotion>
		</div>
	);
}
