export function toSectionAnchorId(idPrefix: string, sectionId: string) {
	return `${idPrefix}-${sectionId}`;
}

export function getSectionElement(idPrefix: string, sectionId: string) {
	const target = document.getElementById(toSectionAnchorId(idPrefix, sectionId));
	if (target === null) {
		throw new Error(`목차의 절 ${sectionId}이 문서에 없다`);
	}

	return target;
}
