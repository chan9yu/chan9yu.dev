"use client";

import { LayoutGrid, List } from "lucide-react";

import type { ViewMode } from "../types/view-mode";
import { SegmentedControl } from "./segmented-control";
import { SegmentedControlOption } from "./segmented-control-option";

type ViewToggleProps = {
	value: ViewMode;
	onChange: (next: ViewMode) => void;
};

export function ViewToggle({ value, onChange }: ViewToggleProps) {
	const handleSelectList = () => {
		onChange("list");
	};

	const handleSelectGrid = () => {
		onChange("grid");
	};

	return (
		<SegmentedControl label="뷰 모드">
			<SegmentedControlOption label="리스트 보기" isSelected={value === "list"} onSelect={handleSelectList}>
				<List />
			</SegmentedControlOption>
			<SegmentedControlOption label="격자 보기" isSelected={value === "grid"} onSelect={handleSelectGrid}>
				<LayoutGrid />
			</SegmentedControlOption>
		</SegmentedControl>
	);
}
