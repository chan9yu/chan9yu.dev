import { Button } from "@dev-blog/ui";
import type { ReactNode } from "react";

import { EmptyState } from "./empty-state";

type ErrorStateProps = {
	error: unknown;
	onRetry: () => void;
	home: ReactNode;
};

export function ErrorState({ error, onRetry, home }: ErrorStateProps) {
	const digest = error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;
	const title = "페이지를 불러오지 못했습니다";

	return (
		<>
			<h1 className="sr-only">{title}</h1>
			<EmptyState
				title={title}
				description="일시적인 문제일 수 있습니다. 다시 시도하거나 홈으로 이동해 주세요."
				action={
					<div className="space-y-4">
						{digest && <p className="font-mono text-mono-md text-text-secondary">오류 코드 {digest}</p>}
						<div className="flex flex-wrap justify-center gap-2">
							<Button kind="gray" size="sm" onClick={onRetry}>
								다시 시도
							</Button>
							{home}
						</div>
					</div>
				}
			/>
		</>
	);
}
