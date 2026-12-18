import { cn } from "@dev-blog/ui";
import type { MouseEvent } from "react";

import { useAppAddress } from "../../../shared/hooks/use-app-address";
import type { SectionHeading } from "../content/projects";
import { getSectionElement } from "../utils/section-anchor";

type DocOutlineProps = {
	idPrefix: string;
	sections: readonly SectionHeading[];
};

export function DocOutline({ idPrefix, sections }: DocOutlineProps) {
	const { replaceAddress } = useAppAddress();

	const handleOutlineClick = (section: SectionHeading) => {
		return (event: MouseEvent<HTMLAnchorElement>) => {
			const shouldUseNativeNavigation =
				event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
			if (shouldUseNativeNavigation) {
				return;
			}

			const target = getSectionElement(idPrefix, section.id);
			event.preventDefault();
			target.scrollIntoView({ block: "start" });
			target.focus({ preventScroll: true });
			replaceAddress({ hash: `#${section.id}` });
		};
	};

	return (
		<nav aria-label="목차" className="flex w-31 flex-col gap-2 border-l border-border-subtle py-0.5 pl-3">
			{sections.map((section) => (
				<a
					key={section.id}
					href={`#${section.id}`}
					onClick={handleOutlineClick(section)}
					className={cn(
						"rounded-6 text-caption-md text-text-tertiary",
						"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
					)}
				>
					{section.title}
				</a>
			))}
		</nav>
	);
}
