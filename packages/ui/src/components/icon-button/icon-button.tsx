import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../utils/cn";

export type IconButtonProps = Omit<ComponentProps<"button">, "children" | "className" | "aria-label"> & {
	label: string;
	icon: ReactNode;
};

export function IconButton({ label, icon, type = "button", ...props }: IconButtonProps) {
	return (
		<button
			{...props}
			type={type}
			aria-label={label}
			className={cn(
				"inline-flex size-11 shrink-0 items-center justify-center",
				"rounded-full text-text-secondary",
				"cursor-pointer transition-colors hover:bg-bg-muted",
				"focus-visible:control-focus disabled:cursor-not-allowed"
			)}
		>
			<span aria-hidden className="size-5 *:size-full">
				{icon}
			</span>
		</button>
	);
}
