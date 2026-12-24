import "./styles/index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app";
import { consumePasswordParam, requestUnlock } from "./utils/unlock";

const rootElement = document.getElementById("root");
if (!rootElement) {
	throw new Error('Root element with id "root" not found');
}

const linkPassword = consumePasswordParam();
const linkUnlockRequest = linkPassword === null ? null : requestUnlock(linkPassword);

createRoot(rootElement).render(
	<StrictMode>
		<App linkUnlockRequest={linkUnlockRequest} />
	</StrictMode>
);
