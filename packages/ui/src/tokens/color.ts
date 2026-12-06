export const palette = {
	gray: {
		0: "#ffffff",
		50: "#f4f5f7",
		75: "#f1f2f5",
		100: "#e9ebef",
		150: "#e7e9ed",
		200: "#d8dbe1",
		300: "#b4b9c4",
		350: "#a3a9b6",
		400: "#9aa0ac",
		450: "#8b93a1",
		500: "#6e7480",
		600: "#5b6270",
		700: "#3d4250",
		750: "#2c303b",
		800: "#2a2e3a",
		850: "#1e212a",
		900: "#14161c",
		950: "#101216"
	},
	purple: {
		50: "#efe8fa",
		100: "#e7defa",
		200: "#cfbdf5",
		300: "#b695f2",
		400: "#a887ea",
		500: "#9068ee",
		600: "#7a45d6",
		700: "#6f2dbd",
		800: "#5b24a0",
		900: "#3a2a66",
		950: "#2a1d47"
	}
} as const;

const { gray, purple } = palette;

export const color = {
	light: {
		"bg-default": gray[0],
		"bg-subtle": gray[50],
		"bg-muted": gray[100],
		"bg-inverse": gray[900],
		"text-primary": gray[900],
		"text-secondary": gray[600],
		"text-tertiary": gray[500],
		"text-inverse": gray[0],
		"border-subtle": gray[150],
		"border-default": gray[200],
		"border-strong": gray[300],
		"border-control": gray[450],
		"accent-default": purple[700],
		"accent-hover": purple[800],
		"accent-subtle": purple[50],
		"accent-subtle-hover": purple[100],
		"accent-foreground": gray[0],
		success: "#00a63e",
		warning: "#d08700",
		danger: "#c4202e",
		"focus-ring": purple[700],
		"overlay-scrim": gray[900]
	},
	dark: {
		"bg-default": gray[900],
		"bg-subtle": gray[850],
		"bg-muted": gray[800],
		"bg-inverse": gray[75],
		"text-primary": gray[75],
		"text-secondary": gray[350],
		"text-tertiary": gray[450],
		"text-inverse": gray[900],
		"border-subtle": gray[750],
		"border-default": gray[700],
		"border-strong": gray[500],
		"border-control": gray[500],
		"accent-default": purple[300],
		"accent-hover": purple[200],
		"accent-subtle": purple[950],
		"accent-subtle-hover": purple[900],
		"accent-foreground": gray[900],
		success: "#05df72",
		warning: "#fdc700",
		danger: "#ff8a93",
		"focus-ring": purple[300],
		"overlay-scrim": "#000000"
	}
} as const;

export type ColorScheme = keyof typeof color;
export type ColorName = keyof (typeof color)["light"];
