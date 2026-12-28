type RouteSearchTarget = {
	kind: "route";
	to: string;
};

type ExternalSearchTarget = {
	kind: "external";
	href: string;
};

type SearchTarget = RouteSearchTarget | ExternalSearchTarget;

export type SearchItem = {
	group: string;
	title: string;
	detail?: string;
	keywords?: string;
	target: SearchTarget;
};

export type SearchMoreLink = {
	label: string;
	to: string;
};
