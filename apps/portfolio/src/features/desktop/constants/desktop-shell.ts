export const INTRO_STORAGE_KEY = "portfolio-intro-played";

export const ADDRESSLESS_STATE = {
	desktop: "addressless"
} as const;

export const NO_ADDRESS = {
	path: null,
	search: "",
	hash: ""
} as const;

// 창 목록은 바로 바뀌는데 라우터는 주소를 transition으로 늦게 그린다.
// 그 사이에 들어온 입력이 옛 주소를 보고 창을 되살리지 않게 셸이 바꾸는 주소는 바로 그린다
export const WINDOW_ADDRESS_UPDATE = {
	replace: true,
	flushSync: true
} as const;

export const EMPTY_HINT_ID = "empty-desktop-hint";
