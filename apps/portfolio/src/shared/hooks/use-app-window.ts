import { useAppAddress } from "./use-app-address";

export function useAppWindow() {
	const controls = useAppAddress();
	if (!("close" in controls)) {
		throw new Error("데스크톱 창에서만 창을 제어할 수 있다");
	}

	return controls;
}
