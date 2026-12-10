"use client";

import Fuse, { type IFuseOptions } from "fuse.js";
import { useEffect, useMemo, useRef, useState } from "react";

import type { SearchPost } from "../types/search-post";

const SEARCH_THRESHOLD = 0.4;
const DEFAULT_LIMIT = 10;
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
	threshold: SEARCH_THRESHOLD
};

type UseSearchOptions = {
	posts: SearchPost[];
	limit?: number;
};

export function useSearch({ posts, limit = DEFAULT_LIMIT }: UseSearchOptions) {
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

	useEffect(() => () => clearTimeout(timerRef.current), []);

	const results = useMemo(() => {
		const trimmed = debouncedQuery.trim();
		if (trimmed === "") return [];

		return fuse.search(trimmed, { limit });
	}, [debouncedQuery, fuse, limit]);

	return {
		query,
		debouncedQuery,
		setQuery,
		results
	};
}
