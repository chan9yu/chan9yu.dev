import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";

type RailItemProps = Omit<ComponentProps<"button">, "className" | "aria-current"> & { isActive?: boolean };

export function RailItem({ isActive, type = "button", ...props }: RailItemProps) {
	return (
		<button
			{...props}
			type={type}
			className={cn(
				"flex h-9 w-full items-center px-3",
				"rounded-8 text-left",
				"cursor-pointer transition-colors hover:bg-bg-subtle focus-visible:control-focus-inset",
				isActive ? "bg-accent-subtle text-small-strong text-accent-default" : "text-small-md text-text-secondary"
			)}
			aria-current={isActive ? "page" : undefined}
		/>
	);
}
