import { useEffect, useState } from "react";

import type { SectionHeading } from "../../../shared/types/project-document";
import { getSectionElement } from "../utils/section-anchor";

export function useActiveSection(idPrefix: string, sections: readonly SectionHeading[]) {
	const [active, setActive] = useState<string>();

	useEffect(() => {
		const headings = sections.map(({ id }) => ({ id, element: getSectionElement(idPrefix, id) }));
		const first = headings[0];
		if (!first) {
			return;
		}
		const scroller = first.element.closest<HTMLElement>("[data-doc-scroll]");
		const root = scroller ?? document.documentElement;
		const source = scroller ?? window;

		const update = () => {
			const top =
				(scroller?.getBoundingClientRect().top ?? 0) + parseFloat(getComputedStyle(first.element).scrollMarginTop);
			const isAtEnd = root.scrollTop > 0 && root.scrollTop + root.clientHeight >= root.scrollHeight - 1;
			const heading = isAtEnd
				? headings.at(-1)
				: headings.findLast(({ element }) => element.getBoundingClientRect().top <= top + 1);
			setActive(heading?.id);
		};

		const observer = new ResizeObserver(update);
		observer.observe(root);
		for (const heading of headings) {
			observer.observe(heading.element);
		}
		source.addEventListener("scroll", update);
		return () => {
			source.removeEventListener("scroll", update);
			observer.disconnect();
		};
	}, [idPrefix, sections]);

	return active;
}
