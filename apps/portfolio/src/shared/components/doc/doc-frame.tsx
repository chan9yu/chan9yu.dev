import { cn } from "@dev-blog/ui";
import type { PropsWithChildren, ReactNode } from "react";

import { usePresentation } from "../../hooks/use-presentation";

type DocFrameProps = PropsWithChildren<{
	measure: "wide" | "narrow";
	aside?: ReactNode;
}>;

export function DocFrame({ measure, aside, children }: DocFrameProps) {
	const presentation = usePresentation();

	if (presentation === "screen") {
		return <div className="flex flex-col gap-3.5 px-4 pt-1 pb-6 break-keep">{children}</div>;
	}

	return (
		<div
			className={cn("@container grid pt-10 pb-18 break-keep", measure === "wide" ? "grid-doc-wide" : "grid-doc-narrow")}
		>
			<article className="col-start-2 flex min-w-0 flex-col">{children}</article>
			{aside && (
				<aside className="sticky top-10 col-start-3 mr-6 hidden self-start justify-self-end @5xl:block">{aside}</aside>
			)}
		</div>
	);
}
