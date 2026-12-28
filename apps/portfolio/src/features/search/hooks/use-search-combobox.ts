import type { KeyboardEvent } from "react";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router";

import type { SearchItem } from "../types/search";
import { groupResults } from "../utils/search-results";

function matchesQuery(item: SearchItem, normalizedQuery: string) {
	return [item.title, item.detail, item.keywords].join(" ").toLowerCase().includes(normalizedQuery);
}

export function useSearchCombobox(items: readonly SearchItem[], isScreen: boolean) {
	const navigate = useNavigate();
	const initialActiveIndex = isScreen ? -1 : 0;
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(initialActiveIndex);

	const normalizedQuery = query.trim().toLowerCase();
	const results = normalizedQuery === "" ? items : items.filter((item) => matchesQuery(item, normalizedQuery));
	const activeItem = results[activeIndex];

	function changeQuery(nextQuery: string) {
		setQuery(nextQuery);
		setActiveIndex(initialActiveIndex);
	}

	const openItem = useCallback(
		(item: SearchItem) => {
			if (item.target.kind === "route") {
				navigate(item.target.to, { replace: !isScreen });
				return;
			}

			window.open(item.target.href, "_blank", "noreferrer");
		},
		[navigate, isScreen]
	);

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		const isComposing = event.nativeEvent.isComposing;
		if (isComposing || results.length === 0) {
			return;
		}

		const lastIndex = results.length - 1;
		if (event.key === "ArrowDown") {
			event.preventDefault();
			setActiveIndex(activeIndex >= lastIndex ? 0 : activeIndex + 1);
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			setActiveIndex(activeIndex <= 0 ? lastIndex : activeIndex - 1);
		} else if (event.key === "Enter" && activeItem !== undefined) {
			event.preventDefault();
			openItem(activeItem);
		}
	};

	return {
		query,
		resultCount: results.length,
		hasActiveOption: activeItem !== undefined,
		groups: groupResults(results),
		activeIndex,
		changeQuery,
		openItem,
		handleKeyDown
	};
}
