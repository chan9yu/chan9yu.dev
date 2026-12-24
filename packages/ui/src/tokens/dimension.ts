export const spacingUnitPx = 4;

export const spacePx = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160] as const;

export const radiusPx = {
	"6": 6,
	"8": 8,
	"12": 12,
	"16": 16,
	"20": 20,
	"24": 24,
	full: 9999
} as const;

export type SpacePx = (typeof spacePx)[number];
export type RadiusName = keyof typeof radiusPx;
