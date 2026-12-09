import { type ReactNode, useState } from "react";

import { SegmentedControlOption } from "./segmented-control-option";

type SegmentedControlProps<Value extends string = string> = {
	label: string;
	options: readonly { value: Value; label: string; icon: ReactNode }[];
	value: Value;
	onValueChange: (value: Value) => void;
};

export function SegmentedControl<Value extends string>({
	label,
	options,
	value,
	onValueChange
}: SegmentedControlProps<Value>) {
	const [focusedValue, setFocusedValue] = useState<Value>();
	const focusedIndex = options.findIndex((option) => option.value === focusedValue);
	const selectedIndex = options.findIndex((option) => option.value === value);
	const tabStopIndex = focusedIndex >= 0 ? focusedIndex : Math.max(0, selectedIndex);

	return (
		<div role="toolbar" aria-label={label} className="inline-flex gap-1 rounded-12 bg-bg-muted p-1">
			{options.map((option, index) => (
				<SegmentedControlOption
					key={option.value}
					{...option}
					selected={option.value === value}
					tabIndex={index === tabStopIndex ? 0 : -1}
					onFocus={setFocusedValue}
					onValueChange={onValueChange}
				/>
			))}
		</div>
	);
}
