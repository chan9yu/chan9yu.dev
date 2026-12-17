import { useEffect, useState } from "react";

import type { AppContentProps } from "../../shared/types/app";
import { PageLoading } from "./page-loading";
import type { PageModule } from "./page-module";

type WindowContentProps = AppContentProps & {
	cachedPage: PageModule | undefined;
	loadPage: () => Promise<PageModule>;
};

// 데스크톱은 느린 창 하나가 다른 창의 표시를 늦추지 않도록 창마다 따로 기다린다
export function WindowContent({ cachedPage, loadPage, ...props }: WindowContentProps) {
	const [page, setPage] = useState(cachedPage);

	useEffect(() => {
		if (page === undefined) {
			void loadPage().then(setPage);
		}
	}, [loadPage, page]);

	if (page === undefined) {
		return <PageLoading />;
	}

	const Content = page.default;

	return <Content {...props} />;
}
