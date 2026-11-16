import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
	if (mode === "lock") {
		return {
			base: "/portfolio/_lock/",
			publicDir: false,
			build: {
				outDir: "dist/lock",
				rolldownOptions: { input: "lock.html" }
			}
		};
	}

	return {
		base: "/portfolio/",
		plugins: [react()],
		build: { outDir: "dist/app" }
	};
});
