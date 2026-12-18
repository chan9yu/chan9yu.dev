import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";

type WindowControlProps = ComponentProps<"button">;

export function WindowControl({ className, ...props }: WindowControlProps) {
	return (
		<button
			type="button"
			{...props}
			className={cn(
				"grid size-4.5 shrink-0 place-items-center rounded-6",
				"cursor-pointer focus-visible:control-focus",
				className
			)}
		/>
	);
}
