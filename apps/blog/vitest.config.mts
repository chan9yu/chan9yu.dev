import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		globals: true,
		environment: "jsdom",
		setupFiles: ["./src/shared/test/setup.ts"],
		include: ["src/**/*.{test,spec}.{ts,tsx}", "scripts/**/*.test.mjs"],
		coverage: {
			provider: "v8",
			reporter: ["text", "json", "html"],
			include: ["src/**/*.{ts,tsx}"],
			exclude: ["src/**/*.d.ts"]
		}
	},
	resolve: {
		alias: {
			"@": path.resolve(import.meta.dirname, "src")
		}
	}
});
