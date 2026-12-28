import { cn } from "@chan9yu/ui";
import type { PropsWithChildren } from "react";

import { usePresentation } from "../../hooks/use-presentation";

type DocSectionProps = PropsWithChildren<{
	id?: string;
	title: string;
}>;

export function DocSection({ id, title, children }: DocSectionProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<section
			id={id}
			tabIndex={id === undefined ? undefined : -1}
			className={cn(
				"flex section-scroll-margin flex-col gap-2.5",
				"text-body-md text-text-primary outline-none",
				isScreen ? "rounded-24 bg-bg-default p-5" : "pt-9"
			)}
		>
			<h2 className={isScreen ? "text-h3-sm" : "text-h3-md"}>{title}</h2>
			{children}
		</section>
	);
}
