import { createContext, use } from "react";

export interface WindowAddressChange {
	search?: string;
	hash?: string;
}

interface AppAddress {
	search: string;
	hash: string;
	replaceAddress: (change: WindowAddressChange) => void;
}

export interface AppWindowControls extends AppAddress {
	close: () => void;
}

export const AppWindowContext = createContext<AppWindowControls | AppAddress | null>(null);

export function useAppAddress() {
	const address = use(AppWindowContext);
	if (address === null) {
		throw new Error("앱 주소는 셸이 제공하는 AppWindowContext 안에서 읽는다");
	}

	return address;
}

export function useAppWindow() {
	const controls = useAppAddress();
	if (!("close" in controls)) {
		throw new Error("데스크톱 창에서만 창을 제어할 수 있다");
	}

	return controls;
}
