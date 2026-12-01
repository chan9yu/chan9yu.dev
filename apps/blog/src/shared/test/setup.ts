import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";

import { resetMockViews } from "@/shared/test/msw/handlers";
import { server } from "@/shared/test/msw/server";

import { installDialogPolyfill } from "./dialog-polyfill";

installDialogPolyfill();

beforeAll(() => {
	server.listen({ onUnhandledFrame: "error" });
});

afterEach(() => {
	cleanup();
	server.resetHandlers();
	resetMockViews();
});

afterAll(() => {
	server.close();
});
