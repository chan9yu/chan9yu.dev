import { cn } from "@dev-blog/ui";
import { type KeyboardEvent, type PropsWithChildren, useId } from "react";

import { useSegmentedControl } from "../hooks/use-segmented-control";

type SegmentedControlOptionProps = PropsWithChildren<{
	label: string;
	isSelected: boolean;
	onSelect: () => void;
}>;

export function SegmentedControlOption({ label, isSelected, onSelect, children }: SegmentedControlOptionProps) {
	const id = useId();
	const { focusedId, onFocusOption } = useSegmentedControl();
	const isTabStop = focusedId === undefined ? isSelected : focusedId === id;

	const handleFocus = () => {
		onFocusOption(id);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
			return;
		}

		event.preventDefault();
		const button = event.currentTarget;
		const next =
			event.key === "ArrowLeft"
				? (button.previousElementSibling ?? button.parentElement?.lastElementChild)
				: (button.nextElementSibling ?? button.parentElement?.firstElementChild);

		if (next instanceof HTMLButtonElement) {
			next.focus();
		}
	};

	return (
		<button
			type="button"
			tabIndex={isTabStop ? 0 : -1}
			onFocus={handleFocus}
			aria-label={label}
			aria-pressed={isSelected}
			onClick={onSelect}
			onKeyDown={handleKeyDown}
			className={cn(
				"inline-flex size-9 items-center justify-center rounded-8",
				"cursor-pointer transition-colors focus-visible:control-focus",
				isSelected ? "bg-bg-default text-text-primary" : "text-text-secondary hover:text-text-primary"
			)}
		>
			<span aria-hidden className="size-4 *:size-full">
				{children}
			</span>
		</button>
	);
}
