import { PROJECT_VIEWS } from "../content/project-views";

export function getNextTabIndex(key: string, index: number) {
	const lastIndex = PROJECT_VIEWS.length - 1;

	switch (key) {
		case "ArrowRight":
			return index === lastIndex ? 0 : index + 1;
		case "ArrowLeft":
			return index === 0 ? lastIndex : index - 1;
		case "Home":
			return 0;
		case "End":
			return lastIndex;
		default:
			return null;
	}
}
