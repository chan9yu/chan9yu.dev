import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";

type LightboxControlProps = ComponentProps<"button">;

export function LightboxControl({ className, ...props }: LightboxControlProps) {
	return (
		<button
			type="button"
			{...props}
			className={cn(
				"absolute inline-flex size-12 cursor-pointer items-center justify-center rounded-full",
				"bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:control-focus",
				className
			)}
		/>
	);
}
