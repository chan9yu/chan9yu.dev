import type { SearchItem } from "../types/search";

interface ResultGroup {
	label: string;
	entries: { item: SearchItem; index: number }[];
}

export function groupResults(results: readonly SearchItem[]) {
	const groups: ResultGroup[] = [];
	results.forEach((item, index) => {
		const lastGroup = groups.at(-1);
		if (lastGroup?.label === item.group) {
			lastGroup.entries.push({ item, index });
			return;
		}

		groups.push({ label: item.group, entries: [{ item, index }] });
	});

	return groups;
}
