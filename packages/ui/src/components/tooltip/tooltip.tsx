"use client";

import { cloneElement, type CSSProperties, type ReactElement, useId, useLayoutEffect, useRef, useState } from "react";

import { cn } from "../../utils/cn";
import { useTooltipInteraction } from "./internal/use-tooltip-interaction";

export type TooltipProps = {
	children: ReactElement<{
		"aria-describedby"?: string;
		style?: CSSProperties;
	}>;
	message: string;
	placement?: "top" | "bottom";
};

export function Tooltip({ children, message, placement = "top" }: TooltipProps) {
	const id = useId();
	const anchorName = `--tooltip-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;

	const tooltipRef = useRef<HTMLDivElement>(null);
	const wrapperRef = useRef<HTMLSpanElement>(null);

	const { isOpen, handlePointerEnter, handlePointerLeave, handleFocus, handleBlur } = useTooltipInteraction();
	const [side, setSide] = useState(placement);

	useLayoutEffect(() => {
		const tooltip = tooltipRef.current;
		if (!isOpen || !tooltip) {
			return;
		}

		tooltip.showPopover();
		const anchor = wrapperRef.current?.firstElementChild;
		if (anchor) {
			const isAbove = tooltip.getBoundingClientRect().bottom <= anchor.getBoundingClientRect().top + 1;
			setSide(isAbove ? "top" : "bottom");
		}
	}, [isOpen]);

	const description = [children.props["aria-describedby"], isOpen && id].filter(Boolean).join(" ") || undefined;

	return (
		<span
			ref={wrapperRef}
			className="contents"
			onPointerEnter={handlePointerEnter}
			onPointerLeave={handlePointerLeave}
			onFocus={handleFocus}
			onBlur={handleBlur}
		>
			{cloneElement(children, {
				"aria-describedby": description,
				style: { ...children.props.style, anchorName }
			})}
			{isOpen && (
				<div
					ref={tooltipRef}
					id={id}
					role="tooltip"
					popover="manual"
					data-tooltip=""
					data-placement={placement}
					data-side={side}
					style={{ positionAnchor: anchorName }}
					className={side === "top" ? "flex flex-col items-center" : "flex flex-col-reverse items-center"}
				>
					<span
						className={cn(
							"rounded-8 bg-bg-inverse px-2.5 py-1.5",
							"text-center text-caption-md text-balance text-text-inverse"
						)}
					>
						{message}
					</span>
					<svg aria-hidden width="14" height="7" className="shrink-0 fill-bg-inverse">
						<path d={side === "top" ? "M0 0H14L7 7Z" : "M0 7H14L7 0Z"} />
					</svg>
				</div>
			)}
		</span>
	);
}
