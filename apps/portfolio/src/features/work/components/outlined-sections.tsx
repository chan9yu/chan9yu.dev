import { cn } from "@dev-blog/ui";
import type { MouseEvent, ReactNode } from "react";

import { DocSection } from "../../../shared/components/doc/doc-section";
import { useAppAddress } from "../../../shared/lib/app-window";
import type { SectionHeading } from "../content/projects";
import { getSectionElement, toSectionAnchorId } from "../utils/section-anchor";

export interface OutlinedSection extends SectionHeading {
	content: ReactNode;
}

type DocOutlineProps = {
	idPrefix: string;
	sections: readonly SectionHeading[];
};

export function DocOutline({ idPrefix, sections }: DocOutlineProps) {
	const { replaceAddress } = useAppAddress();

	const handleOutlineClick = (section: SectionHeading) => {
		return (event: MouseEvent<HTMLAnchorElement>) => {
			const opensElsewhere = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
			if (opensElsewhere) {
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

type OutlinedSectionsProps = {
	idPrefix: string;
	sections: readonly OutlinedSection[];
};

export function OutlinedSections({ idPrefix, sections }: OutlinedSectionsProps) {
	return sections.map((section) => (
		<DocSection key={section.id} id={toSectionAnchorId(idPrefix, section.id)} title={section.title}>
			{section.content}
		</DocSection>
	));
}
