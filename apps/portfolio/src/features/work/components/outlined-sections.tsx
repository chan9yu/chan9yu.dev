import { DocSection } from "../../../shared/components/doc/doc-section";
import type { OutlinedSection } from "../types/section";
import { toSectionAnchorId } from "../utils/section-anchor";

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
