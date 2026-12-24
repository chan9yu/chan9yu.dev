import { lazy } from "react";

import { usePresentation } from "../../shared/hooks/use-presentation";
import type { AppContentProps, PortfolioApp } from "../../shared/types/app";
import { PageLoadError } from "./page-load-error";
import type { PageModule } from "./page-module";
import { WindowContent } from "./window-content";

export function lazyPage(importPage: () => Promise<PortfolioApp["Content"]>) {
	let cachedPage: PageModule | undefined;

	async function loadPage(): Promise<PageModule> {
		try {
			cachedPage = { default: await importPage() };
			return cachedPage;
		} catch (error) {
			console.error("[portfolio] 앱을 불러오지 못했다", error);
			return { default: PageLoadError };
		}
	}

	// 모바일은 본문이 그려진 뒤에 ScrollRestoration이 스크롤 위치를 복원해야 한다
	const ScreenContent = lazy(loadPage);

	return function LazyPage(props: AppContentProps) {
		if (usePresentation() === "window") {
			return <WindowContent {...props} cachedPage={cachedPage} loadPage={loadPage} />;
		}

		return <ScreenContent {...props} />;
	};
}
