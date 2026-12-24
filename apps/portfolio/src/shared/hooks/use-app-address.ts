import { use } from "react";

import { AppWindowContext } from "../lib/app-window";

export function useAppAddress() {
	const address = use(AppWindowContext);
	if (address === null) {
		throw new Error("앱 주소는 셸이 제공하는 AppWindowContext 안에서 읽는다");
	}

	return address;
}
