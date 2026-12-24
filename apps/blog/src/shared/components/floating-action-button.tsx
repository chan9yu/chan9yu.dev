import { cn } from "@dev-blog/ui";
import type { ComponentProps, ReactNode } from "react";

type FloatingActionButtonProps = Omit<ComponentProps<"button">, "children" | "className" | "aria-label"> & {
	label: string;
	icon: ReactNode;
};

export function FloatingActionButton({ label, icon, type = "button", ...props }: FloatingActionButtonProps) {
	return (
		<button
			{...props}
			type={type}
			aria-label={label}
			className={cn(
				"inline-flex size-12 shrink-0 items-center justify-center",
				"rounded-full bg-accent-default text-accent-foreground",
				"cursor-pointer transition-colors hover:bg-accent-hover",
				"focus-visible:control-focus disabled:cursor-not-allowed"
			)}
		>
			<span aria-hidden className="size-5.5 *:size-full">
				{icon}
			</span>
		</button>
	);
}
