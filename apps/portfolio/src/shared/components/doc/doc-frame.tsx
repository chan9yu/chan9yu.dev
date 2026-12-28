import { cn } from "@chan9yu/ui";
import type { PropsWithChildren, ReactNode } from "react";

import { usePresentation } from "../../hooks/use-presentation";

type DocFrameProps = PropsWithChildren<{
	measure: "wide" | "narrow";
	aside?: ReactNode;
}>;

export function DocFrame({ measure, aside, children }: DocFrameProps) {
	const presentation = usePresentation();

	if (presentation === "screen") {
		return (
			<div className="flex flex-col gap-3.5 px-4 pt-1 pb-6 break-keep print:block">
				{children}
				{aside && <aside className="sticky bottom-4 self-end print:hidden">{aside}</aside>}
			</div>
		);
	}

	return (
		<div
			className={cn(
				"@container grid pt-10 pb-18 break-keep print:block print:py-0",
				measure === "wide" ? "grid-doc-wide" : "grid-doc-narrow"
			)}
		>
			<article className="col-start-2 flex min-w-0 flex-col print:block">{children}</article>
			{aside && (
				<aside className="sticky bottom-4 col-start-2 self-start justify-self-end @5xl:top-10 @5xl:bottom-auto @5xl:col-start-3 @5xl:row-start-1 @5xl:mr-6 print:hidden">
					{aside}
				</aside>
			)}
		</div>
	);
}
