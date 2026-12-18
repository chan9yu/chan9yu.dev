import { useReducer } from "react";

import { isWindowVisible, windowReducer } from "../utils/window-stack";

export function useWindowManager() {
	const [stack, dispatch] = useReducer(windowReducer, []);
	const visibleStack = stack.filter(isWindowVisible);

	return {
		stack,
		visibleStack,
		frontWindow: visibleStack.at(-1),
		dispatch
	};
}
