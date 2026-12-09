"use client";

import { LayoutGrid, List } from "lucide-react";

import type { ViewMode } from "./post-view-swap";
import { SegmentedControl } from "./segmented-control";

const VIEW_OPTIONS = [
	{ value: "list", label: "리스트 보기", icon: <List /> },
	{ value: "grid", label: "격자 보기", icon: <LayoutGrid /> }
] as const;

type ViewToggleProps = {
	value: ViewMode;
	onChange: (next: ViewMode) => void;
};

export function ViewToggle({ value, onChange }: ViewToggleProps) {
	return <SegmentedControl label="뷰 모드" options={VIEW_OPTIONS} value={value} onValueChange={onChange} />;
}
