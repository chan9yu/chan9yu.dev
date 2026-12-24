import { createContext } from "react";

export type SegmentedControlContextValue = {
	focusedId: string | undefined;
	onFocusOption: (id: string) => void;
};

export const SegmentedControlContext = createContext<SegmentedControlContextValue | null>(null);
