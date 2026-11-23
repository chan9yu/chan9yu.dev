import { createContext, use } from "react";

export type Presentation = "window" | "screen";

export const PresentationContext = createContext<Presentation | null>(null);

export function usePresentation() {
	const presentation = use(PresentationContext);
	if (presentation === null) {
		throw new Error("문서 블록은 PresentationContext 안에서 그린다. 셸이 window나 screen을 넘겨야 한다");
	}

	return presentation;
}
