import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";

type ContainerProps = ComponentProps<"div"> & {
	size?: "default" | "prose";
};

export function Container({ size = "default", className, ...rest }: ContainerProps) {
	return (
		<div
			className={cn(
				"mx-auto w-full px-5 w420:px-7 w900:px-10",
				size === "default" && "max-w-content",
				size === "prose" && "max-w-prose",
				className
			)}
			{...rest}
		/>
	);
}
