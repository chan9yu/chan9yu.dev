import { globSync } from "node:fs";
import { resolve } from "node:path";

import type { InlineConfig, Plugin } from "vite";
import { runnerImport } from "vite";

const APP_ROOT = resolve(import.meta.dirname, "..");

export function verifyContent(createConfig: () => InlineConfig): Plugin {
	return {
		name: "portfolio:verify-content",
		apply: "build",
		async buildStart() {
			// content 모듈의 frontmatter 검증은 브라우저에서 모듈을 읽을 때 돈다. 빌드 중에 Node에서 한 번 실행해 틀린 내용이면 빌드를 멈춘다
			for (const file of globSync("src/features/*/content/*.ts", { cwd: APP_ROOT })) {
				await runnerImport(resolve(APP_ROOT, file), createConfig());
			}
			await runnerImport(resolve(APP_ROOT, "src/app/validation/verify-documents.tsx"), {
				...createConfig(),
				// 개발 모드로 변환한 MDX는 React 운영 빌드에 없는 jsxDEV를 호출한다
				mode: "production"
			});
		}
	};
}
