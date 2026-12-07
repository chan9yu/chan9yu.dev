"use client";

import {
	cloneElement,
	type CSSProperties,
	type FocusEvent,
	type ReactElement,
	useEffect,
	useId,
	useLayoutEffect,
	useRef,
	useState
} from "react";

import { cn } from "../../utils/cn";

const OPEN_DELAY_MS = 500;
const CLOSE_DELAY_MS = 100;

type Side = "top" | "bottom";

type TriggerProps = {
	"aria-describedby"?: string;
	style?: CSSProperties;
};

export type TooltipProps = {
	children: ReactElement<TriggerProps>;
	message: string;
	placement?: Side;
};

export function Tooltip({ children, message, placement = "top" }: TooltipProps) {
	const id = useId();
	const anchorName = `--tooltip-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;

	const tooltipRef = useRef<HTMLDivElement>(null);
	const wrapperRef = useRef<HTMLSpanElement>(null);
	const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
	const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

	const [hovered, setHovered] = useState(false);
	const [focused, setFocused] = useState(false);
	const [dismissed, setDismissed] = useState(false);
	const [side, setSide] = useState<Side>(placement);

	const open = (hovered || focused) && !dismissed;

	useEffect(
		() => () => {
			clearTimeout(openTimer.current);
			clearTimeout(closeTimer.current);
		},
		[]
	);

	useLayoutEffect(() => {
		const tooltip = tooltipRef.current;
		if (!open || !tooltip) return;

		tooltip.showPopover();
		const anchor = wrapperRef.current?.firstElementChild;
		if (anchor) {
			const isAbove = tooltip.getBoundingClientRect().bottom <= anchor.getBoundingClientRect().top + 1;
			setSide(isAbove ? "top" : "bottom");
		}
	}, [open]);

	useEffect(() => {
		if (!open) return;

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				event.stopPropagation();
				setDismissed(true);
			}
		};

		document.addEventListener("keydown", handleEscape, true);

		return () => {
			document.removeEventListener("keydown", handleEscape, true);
		};
	}, [open]);

	function scheduleClose() {
		clearTimeout(openTimer.current);
		clearTimeout(closeTimer.current);
		closeTimer.current = setTimeout(() => setHovered(false), CLOSE_DELAY_MS);
	}

	const handlePointerEnter = () => {
		clearTimeout(closeTimer.current);
		setDismissed(false);
		openTimer.current = setTimeout(() => setHovered(true), OPEN_DELAY_MS);
	};

	const handlePointerLeave = () => {
		scheduleClose();
	};

	const handleFocus = (event: FocusEvent<HTMLSpanElement>) => {
		if (event.target.matches(":focus-visible")) {
			setDismissed(false);
			setFocused(true);
		}
	};

	const handleBlur = () => {
		setFocused(false);
	};

	const description = [children.props["aria-describedby"], open && id].filter(Boolean).join(" ") || undefined;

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
			{open && (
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
