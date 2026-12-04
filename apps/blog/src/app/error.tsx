"use client";

import { Button } from "@/shared/components/button";
import { Container } from "@/shared/components/container";

type ErrorPageProps = {
	error: unknown;
	retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
	const digest = error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;

	return (
		<Container>
			<div className="flex flex-col items-start pt-10 pb-6">
				<span className="bg-logo-mark mb-7 block size-11 opacity-55" aria-hidden />
				<p className="text-text-tertiary text-13 mb-3 font-mono tracking-widest">ERROR</p>
				<h1 className="text-foreground tracking-hero mb-4 text-3xl leading-tight font-extrabold text-pretty">
					페이지를 불러오지 못했습니다
				</h1>
				<div className="mb-8 space-y-2">
					<p className="text-muted-foreground leading-prose max-w-prose text-base text-pretty">
						일시적인 문제일 수 있습니다. 다시 시도하거나 홈으로 이동해 주세요.
					</p>
					{digest && <p className="text-text-tertiary text-chip font-mono">오류 코드 {digest}</p>}
				</div>
				<div className="flex flex-wrap gap-2">
					<Button variant="accent" onClick={retry}>
						다시 시도
					</Button>
					<Button href="/">홈으로</Button>
				</div>
			</div>
		</Container>
	);
}
