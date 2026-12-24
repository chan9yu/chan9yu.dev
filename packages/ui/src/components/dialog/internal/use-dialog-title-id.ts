import { use } from "react";

import { DialogTitleContext } from "./dialog-title-context";

export function useDialogTitleId() {
	const titleId = use(DialogTitleContext);
	if (titleId === null) {
		throw new Error("DialogTitle은 Dialog나 Drawer 안에서 쓴다");
	}

	return titleId;
}
