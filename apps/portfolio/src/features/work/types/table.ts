import type { ReactNode } from "react";

export type TableRow = readonly ReactNode[];

export type ResultRow = {
	item: string;
	before: string;
	after: string;
	basis: string;
};

export type OptionRow = {
	method: string;
	result: string;
	verdict: "제외" | "선택";
};
