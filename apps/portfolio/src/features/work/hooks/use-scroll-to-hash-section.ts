import { useEffectEvent, useLayoutEffect } from "react";

import { useAppAddress } from "../../../shared/lib/app-window";
import type { SectionHeading } from "../content/projects";
import { getSectionElement } from "../utils/section-anchor";

export function useScrollToHashSection(idPrefix: string, sections: readonly SectionHeading[]) {
	const { hash } = useAppAddress();

	const scrollToSection = useEffectEvent((sectionId: string) => {
		if (sections.some((section) => section.id === sectionId)) {
			getSectionElement(idPrefix, sectionId).scrollIntoView({ block: "start" });
		}
	});

	useLayoutEffect(() => {
		scrollToSection(hash.slice(1));
	}, [hash]);
}
