export const fontFamily = {
	sans: [
		"Pretendard Variable",
		"Pretendard",
		"system-ui",
		"-apple-system",
		"BlinkMacSystemFont",
		"Apple SD Gothic Neo",
		"Malgun Gothic",
		"sans-serif"
	],
	mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "SF Mono", "Menlo", "Consolas", "monospace"]
} as const;

type TextStyle = {
	fontSizePx: number;
	lineHeightPx: number;
	fontWeight: 400 | 500 | 700;
	letterSpacingEm: number;
};

export const textStyle = {
	"display-lg": {
		fontSizePx: 60,
		lineHeightPx: 76,
		fontWeight: 700,
		letterSpacingEm: -0.03
	},
	"display-md": {
		fontSizePx: 46,
		lineHeightPx: 60,
		fontWeight: 700,
		letterSpacingEm: -0.03
	},
	"display-sm": {
		fontSizePx: 32,
		lineHeightPx: 43,
		fontWeight: 700,
		letterSpacingEm: -0.025
	},
	"h1-lg": {
		fontSizePx: 44,
		lineHeightPx: 58,
		fontWeight: 700,
		letterSpacingEm: -0.02
	},
	"h1-md": {
		fontSizePx: 36,
		lineHeightPx: 48,
		fontWeight: 700,
		letterSpacingEm: -0.02
	},
	"h1-sm": {
		fontSizePx: 28,
		lineHeightPx: 38,
		fontWeight: 700,
		letterSpacingEm: -0.02
	},
	"h2-lg": {
		fontSizePx: 36,
		lineHeightPx: 48,
		fontWeight: 700,
		letterSpacingEm: -0.02
	},
	"h2-md": {
		fontSizePx: 30,
		lineHeightPx: 41,
		fontWeight: 700,
		letterSpacingEm: -0.02
	},
	"h2-sm": {
		fontSizePx: 24,
		lineHeightPx: 33,
		fontWeight: 700,
		letterSpacingEm: -0.02
	},
	"h3-lg": {
		fontSizePx: 24,
		lineHeightPx: 34,
		fontWeight: 700,
		letterSpacingEm: -0.015
	},
	"h3-md": {
		fontSizePx: 22,
		lineHeightPx: 31,
		fontWeight: 700,
		letterSpacingEm: -0.015
	},
	"h3-sm": {
		fontSizePx: 19,
		lineHeightPx: 27,
		fontWeight: 700,
		letterSpacingEm: -0.015
	},
	"lead-lg": {
		fontSizePx: 20,
		lineHeightPx: 32,
		fontWeight: 400,
		letterSpacingEm: -0.01
	},
	"lead-md": {
		fontSizePx: 18,
		lineHeightPx: 29,
		fontWeight: 400,
		letterSpacingEm: -0.01
	},
	"lead-sm": {
		fontSizePx: 17,
		lineHeightPx: 27,
		fontWeight: 400,
		letterSpacingEm: -0.01
	},
	"body-md": {
		fontSizePx: 17,
		lineHeightPx: 28,
		fontWeight: 400,
		letterSpacingEm: -0.01
	},
	"body-strong": {
		fontSizePx: 17,
		lineHeightPx: 28,
		fontWeight: 700,
		letterSpacingEm: -0.01
	},
	"small-md": {
		fontSizePx: 15,
		lineHeightPx: 24,
		fontWeight: 400,
		letterSpacingEm: -0.005
	},
	"small-strong": {
		fontSizePx: 15,
		lineHeightPx: 24,
		fontWeight: 500,
		letterSpacingEm: -0.005
	},
	"label-lg": {
		fontSizePx: 16,
		lineHeightPx: 24,
		fontWeight: 500,
		letterSpacingEm: -0.005
	},
	"label-md": {
		fontSizePx: 15,
		lineHeightPx: 20,
		fontWeight: 500,
		letterSpacingEm: -0.005
	},
	"caption-md": {
		fontSizePx: 13,
		lineHeightPx: 20,
		fontWeight: 500,
		letterSpacingEm: 0
	},
	"figure-lg": {
		fontSizePx: 40,
		lineHeightPx: 48,
		fontWeight: 700,
		letterSpacingEm: -0.02
	},
	"figure-md": {
		fontSizePx: 28,
		lineHeightPx: 36,
		fontWeight: 700,
		letterSpacingEm: -0.02
	},
	"figure-sm": {
		fontSizePx: 22,
		lineHeightPx: 30,
		fontWeight: 700,
		letterSpacingEm: -0.015
	},
	"key-md": {
		fontSizePx: 12,
		lineHeightPx: 16,
		fontWeight: 500,
		letterSpacingEm: 0
	},
	"mono-md": {
		fontSizePx: 13,
		lineHeightPx: 21,
		fontWeight: 400,
		letterSpacingEm: 0
	},
	"mono-sm": {
		fontSizePx: 12,
		lineHeightPx: 16,
		fontWeight: 500,
		letterSpacingEm: 0
	}
} as const satisfies Record<string, TextStyle>;

export type TextStyleName = keyof typeof textStyle;
