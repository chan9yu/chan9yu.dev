export type SearchTarget = { kind: "route"; to: string } | { kind: "external"; href: string };

export interface SearchItem {
	group: string;
	title: string;
	detail?: string;
	target: SearchTarget;
}

export interface SearchMoreLink {
	label: string;
	to: string;
}
