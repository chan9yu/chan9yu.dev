import type { ProjectView } from "../content/project-views";

export function toViewTabId(idPrefix: string, view: ProjectView) {
	return `${idPrefix}-tab-${view.id}`;
}

export function toViewPanelId(idPrefix: string) {
	return `${idPrefix}-panel`;
}
