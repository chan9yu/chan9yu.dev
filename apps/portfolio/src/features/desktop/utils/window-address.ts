export function isAddressless(state: unknown) {
	return typeof state === "object" && state !== null && "desktop" in state && state.desktop === "addressless";
}

export function toWindowPath(pathname: string) {
	return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

// react-router는 history.state.idx에 기록 순서를 적는다. 뒤로 가기와 앞으로 가기를 가르는 공개 API가 없어 이 값을 비교한다
export function readHistoryIndex() {
	const state: unknown = window.history.state;
	if (typeof state === "object" && state !== null && "idx" in state && typeof state.idx === "number") {
		return state.idx;
	}

	return null;
}
