import { use } from "react";

import { PresentationContext } from "../lib/presentation";

export function usePresentation() {
	const presentation = use(PresentationContext);
	if (presentation === null) {
		throw new Error("문서 블록은 PresentationContext 안에서 그린다. 셸이 window나 screen을 넘겨야 한다");
	}

	return presentation;
}
