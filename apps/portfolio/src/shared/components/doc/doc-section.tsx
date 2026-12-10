import type { ReactNode } from "react";

import { usePresentation } from "../../lib/presentation";

type DocSectionProps = {
	id?: string;
	title: string;
	children: ReactNode;
};

export function DocSection({ id, title, children }: DocSectionProps) {
	const presentation = usePresentation();
	const anchorProps = id === undefined ? {} : { id, tabIndex: -1 };

	if (presentation === "screen") {
		return (
			<section
				{...anchorProps}
				className="flex flex-col gap-2.5 rounded-24 bg-bg-default p-5 text-body-md text-text-primary outline-none"
			>
				<h2 className="text-h3-sm">{title}</h2>
				{children}
			</section>
		);
	}

	return (
		<section {...anchorProps} className="flex flex-col gap-2.5 pt-9 text-body-md text-text-primary outline-none">
			<h2 className="text-h3-md">{title}</h2>
			{children}
		</section>
	);
}
