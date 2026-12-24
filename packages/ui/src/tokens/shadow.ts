export const shadow = {
	sm: "0 1px 2px 0 #0f17290f",
	md: "0 4px 8px 0 #0f172914, 0 2px 4px 0 #0f17290a",
	lg: "0 16px 32px 0 #0f17291f, 0 4px 8px 0 #0f17290f",
	window: "0 24px 48px 0 #14161c29, 0 2px 6px 0 #14161c0f"
} as const;

export type ShadowName = keyof typeof shadow;
