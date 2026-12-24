import type { SearchResult } from "../types/search-result";

export function findMatchIndices(result: SearchResult, key: "title" | "description") {
	const match = result.matches?.find((candidate) => candidate.key === key);
	return match?.indices ?? [];
}
