import { cn } from "@dev-blog/ui";
import { ArrowUpRight } from "lucide-react";

type DockTooltipProps = {
	label: string;
	isExternal: boolean;
};

export function DockTooltip({ label, isExternal }: DockTooltipProps) {
	return (
		<span
			aria-hidden
			className={cn(
				"absolute bottom-full left-1/2 mb-3.25 flex -translate-x-1/2 flex-col items-center",
				"pointer-events-none opacity-0 duration-fast",
				"group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity"
			)}
		>
			<span
				className={cn(
					"flex items-center gap-0.5 px-2.5 py-1.5",
					"rounded-8 bg-bg-inverse",
					"text-caption-md whitespace-nowrap text-text-inverse"
				)}
			>
				{label}
				{isExternal && <ArrowUpRight size={14} nonScalingStroke />}
			</span>
			<svg viewBox="0 0 14 7" className="h-1.75 w-3.5 fill-bg-inverse">
				<path d="M0 0H14L8.4 5.9C8.026 6.266 7.524 6.472 7 6.472C6.476 6.472 5.974 6.266 5.6 5.9L0 0Z" />
			</svg>
		</span>
	);
}
