type TransferSegment = {
	label: string;
	kb: number;
	tone: "before" | "before-soft" | "after";
};

export type TransferBar = {
	label: string;
	totalKb: number;
	note: string;
	segments: readonly TransferSegment[];
};
