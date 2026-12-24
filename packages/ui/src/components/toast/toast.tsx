"use client";

import { AnimatePresence, LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

import { TOAST_VARIANTS } from "../../constants/toast";
import { cn } from "../../utils/cn";
import { loadMotionFeatures } from "../../utils/load-motion-features";

export type ToastProps = {
	open: boolean;
	message: string;
	icon?: ReactNode;
};

export function Toast({ open, message, icon }: ToastProps) {
	const shouldReduceMotion = useReducedMotion() === true;

	return (
		<div role="status" aria-live="polite" aria-atomic="true">
			<LazyMotion features={loadMotionFeatures} strict>
				<AnimatePresence custom={shouldReduceMotion}>
					{open && (
						<m.div
							key="toast"
							custom={shouldReduceMotion}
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
