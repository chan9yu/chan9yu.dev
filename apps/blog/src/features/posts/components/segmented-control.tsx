import { type PropsWithChildren, useState } from "react";

import { SegmentedControlContext } from "../context/segmented-control-context";

type SegmentedControlProps = PropsWithChildren<{
	label: string;
}>;

export function SegmentedControl({ label, children }: SegmentedControlProps) {
	const [focusedId, setFocusedId] = useState<string>();

	return (
		<SegmentedControlContext value={{ focusedId, onFocusOption: setFocusedId }}>
			<div role="toolbar" aria-label={label} className="inline-flex gap-1 rounded-12 bg-bg-muted p-1">
				{children}
			</div>
		</SegmentedControlContext>
	);
}
