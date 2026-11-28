import { lazy, useEffect, useState } from "react";

import { usePresentation } from "../../shared/lib/presentation";
import type { AppContentProps, PortfolioApp } from "../../shared/types/app";
import { PageLoadError, PageLoading } from "./page-load-state";

type PageModule = { default: PortfolioApp["Content"] };

export function lazyPage(importPage: () => Promise<PageModule>) {
	let cachedPage: PageModule | undefined;

	async function loadPage(): Promise<PageModule> {
		try {
			cachedPage = await importPage();
			return cachedPage;
		} catch (error) {
			console.error("[portfolio] 앱을 불러오지 못했다", error);
			return { default: PageLoadError };
		}
	}

	// 모바일은 본문이 그려진 뒤에 ScrollRestoration이 스크롤 위치를 복원해야 한다
	const ScreenContent = lazy(loadPage);

	// 데스크톱은 느린 창 하나가 다른 창의 표시를 늦추지 않도록 창마다 따로 기다린다
	function WindowContent(props: AppContentProps) {
		const [page, setPage] = useState(cachedPage);
		useEffect(() => {
			if (page === undefined) {
				void loadPage().then(setPage);
			}
		}, [page]);

		if (page === undefined) {
			return <PageLoading />;
		}

		const Content = page.default;
		return <Content {...props} />;
	}

	return function LazyPage(props: AppContentProps) {
		const Content = usePresentation() === "window" ? WindowContent : ScreenContent;
		return <Content {...props} />;
	};
}
