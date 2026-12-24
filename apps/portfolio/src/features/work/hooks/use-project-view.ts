import { useAppAddress } from "../../../shared/hooks/use-app-address";
import type { ProjectView } from "../content/project-views";
import { ALL_PROJECTS_VIEW, PROJECT_VIEWS } from "../content/project-views";

const VIEW_PARAM = "view";

export function useProjectView() {
	const { search, replaceAddress } = useAppAddress();

	const searchParams = new URLSearchParams(search);
	const requestedViewId = searchParams.get(VIEW_PARAM);
	const view = PROJECT_VIEWS.find((candidate) => candidate.id === requestedViewId) ?? ALL_PROJECTS_VIEW;

	const selectView = (nextView: ProjectView) => {
		const nextParams = new URLSearchParams(searchParams);
		if (nextView.id === ALL_PROJECTS_VIEW.id) {
			nextParams.delete(VIEW_PARAM);
		} else {
			nextParams.set(VIEW_PARAM, nextView.id);
		}

		const query = nextParams.toString();
		replaceAddress({ search: query === "" ? "" : `?${query}` });
	};

	return {
		view,
		selectView
	};
}
