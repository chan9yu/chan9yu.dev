"use client";

import { use } from "react";

import { SegmentedControlContext } from "../context/segmented-control-context";

export function useSegmentedControl() {
	const context = use(SegmentedControlContext);
	if (!context) {
		throw new Error("SegmentedControlOption은 <SegmentedControl> 안에서만 쓸 수 있습니다.");
	}

	return context;
}
