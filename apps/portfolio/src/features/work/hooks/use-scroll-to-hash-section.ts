import { useEffectEvent, useLayoutEffect } from "react";

import { useAppAddress } from "../../../shared/hooks/use-app-address";
import type { SectionHeading } from "../../../shared/types/project-document";
import { getSectionElement } from "../utils/section-anchor";

export function useScrollToHashSection(idPrefix: string, sections: readonly SectionHeading[]) {
	const { hash, shouldRestoreScroll } = useAppAddress();

	const scrollToSection = useEffectEvent((sectionId: string) => {
		if (sections.some((section) => section.id === sectionId)) {
			getSectionElement(idPrefix, sectionId).scrollIntoView({ block: "start" });
		}
	});

	useLayoutEffect(() => {
		if (!shouldRestoreScroll) {
			scrollToSection(hash.slice(1));
		}
	}, [hash, shouldRestoreScroll]);
}
