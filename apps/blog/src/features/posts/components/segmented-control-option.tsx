import { cn } from "@dev-blog/ui";
import type { KeyboardEvent, ReactNode } from "react";

type SegmentedControlOptionProps<Value extends string> = {
	value: Value;
	label: string;
	icon: ReactNode;
	selected: boolean;
	tabIndex: number;
	onFocus: (value: Value) => void;
	onValueChange: (value: Value) => void;
};

export function SegmentedControlOption<Value extends string>({
	value,
	label,
	icon,
	selected,
	tabIndex,
	onFocus,
	onValueChange
}: SegmentedControlOptionProps<Value>) {
	const handleFocus = () => {
		onFocus(value);
	};

	const handleClick = () => {
		onValueChange(value);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
		event.preventDefault();
		const button = event.currentTarget;
		const next =
			event.key === "ArrowLeft"
				? (button.previousElementSibling ?? button.parentElement?.lastElementChild)
				: (button.nextElementSibling ?? button.parentElement?.firstElementChild);
		if (next instanceof HTMLButtonElement) next.focus();
	};

	return (
		<button
			type="button"
			tabIndex={tabIndex}
			onFocus={handleFocus}
			aria-label={label}
			aria-pressed={selected}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
			className={cn(
				"inline-flex size-9 items-center justify-center rounded-8",
				"cursor-pointer transition-colors focus-visible:control-focus",
				selected ? "bg-bg-default text-text-primary" : "text-text-secondary hover:text-text-primary"
			)}
		>
			<span aria-hidden className="size-4 *:size-full">
				{icon}
			</span>
		</button>
	);
}
