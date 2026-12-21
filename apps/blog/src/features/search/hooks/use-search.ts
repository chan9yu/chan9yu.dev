"use client";

import Fuse, { type IFuseOptions } from "fuse.js";
import { useEffect, useMemo, useRef, useState } from "react";

import type { SearchPost } from "../types/search-post";

const RESULT_LIMIT = 10;
const DEBOUNCE_MS = 200;

const FUSE_OPTIONS: IFuseOptions<SearchPost> = {
	keys: [
		{ name: "title", weight: 0.5 },
		{ name: "description", weight: 0.3 },
		{ name: "tags", weight: 0.2 }
	],
	includeMatches: true,
	ignoreLocation: true,
	minMatchCharLength: 2,
	threshold: 0.4
};

function getSearchPhase(query: string, searchTerm: string, resultCount: number) {
	if (searchTerm === "") {
		return query.trim() === "" ? "idle" : "pending";
	}

	return resultCount > 0 ? "results" : "empty";
}

export function useSearch(posts: SearchPost[]) {
	const [query, setQueryState] = useState("");
	const [debouncedQuery, setDebouncedQuery] = useState("");

	const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

	const fuse = useMemo(() => new Fuse(posts, FUSE_OPTIONS), [posts]);

	const setQuery = (next: string) => {
		setQueryState(next);
		clearTimeout(timerRef.current);

		if (next === "") {
			setDebouncedQuery("");
			return;
		}

		timerRef.current = setTimeout(() => setDebouncedQuery(next), DEBOUNCE_MS);
	};

	useEffect(() => {
		return () => {
			clearTimeout(timerRef.current);
		};
	}, []);

	const searchTerm = debouncedQuery.trim();
	const results = useMemo(() => {
		if (searchTerm === "") {
			return [];
		}

		return fuse.search(searchTerm, { limit: RESULT_LIMIT });
	}, [fuse, searchTerm]);

	return {
		query,
		setQuery,
		searchTerm,
		phase: getSearchPhase(query, searchTerm, results.length),
		results
	};
}
