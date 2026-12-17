import { createContext } from "react";

export type WindowAddressChange = {
	search?: string;
	hash?: string;
};

type AppAddress = {
	search: string;
	hash: string;
	replaceAddress: (change: WindowAddressChange) => void;
};

type AppWindowControls = AppAddress & {
	close: () => void;
};

export const AppWindowContext = createContext<AppWindowControls | AppAddress | null>(null);
