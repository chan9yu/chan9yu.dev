import { tv } from "@dev-blog/ui";
import { useId } from "react";

import type { WidgetSlot } from "../../../shared/types/layout";

const homeWidget = tv({
	slots: {
		cell: "flex flex-col items-center gap-1.5",
		frame: "w-full"
	},
	variants: {
		size: {
			small: { cell: "col-span-2", frame: "aspect-square" },
			medium: { cell: "col-span-4", frame: "h-38.5" },
			large: { cell: "col-span-4 row-span-2", frame: "flex-1" }
		}
	}
});

type HomeWidgetProps = {
	slot: WidgetSlot;
};

export function HomeWidget({ slot }: HomeWidgetProps) {
	const labelId = useId();
	const { cell, frame } = homeWidget({ size: slot.size });

	return (
		<div role="group" aria-labelledby={labelId} className={cell()}>
			<div className={frame()}>{slot.content}</div>
			<span id={labelId} className="text-caption-md text-desktop-text">
				{slot.label}
			</span>
		</div>
	);
}
