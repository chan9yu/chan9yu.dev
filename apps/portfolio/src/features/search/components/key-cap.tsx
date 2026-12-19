import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";

type KeyCapProps = ComponentProps<"kbd">;

export function KeyCap(props: KeyCapProps) {
	return (
		<kbd
			{...props}
			className={cn(
				"flex h-5 shrink-0 items-center px-1.5",
				"rounded-6 border border-border-default bg-bg-default",
				"font-sans text-key-md text-text-secondary"
			)}
		/>
	);
}
