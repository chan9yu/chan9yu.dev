import { useSyncExternalStore } from "react";

import { getActiveTag } from "../utils/active-tag";

const subscribe = (listener: () => void) => {
	// Next 라우터는 useInsertionEffect 안에서 history를 고친다. 그 안에서 바로 알리면 React가 상태 변경을 막는다
	const handleEntryChange = () => queueMicrotask(listener);
	window.navigation.addEventListener("currententrychange", handleEntryChange);

	return () => {
		window.navigation.removeEventListener("currententrychange", handleEntryChange);
	};
};

const getServerSnapshot = () => {
	return null;
};

export function useActiveTag() {
	return useSyncExternalStore(subscribe, getActiveTag, getServerSnapshot);
}
