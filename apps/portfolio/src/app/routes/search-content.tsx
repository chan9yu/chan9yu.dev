import { SearchPanel } from "../../features/search/components/search-panel";
import { ALL_PROJECTS_LINK, SEARCH_ITEMS } from "../constants/search-content";

export function SearchContent() {
	return <SearchPanel items={SEARCH_ITEMS} moreLink={ALL_PROJECTS_LINK} />;
}
