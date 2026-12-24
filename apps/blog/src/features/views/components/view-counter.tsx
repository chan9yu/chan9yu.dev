"use client";

import { Eye } from "lucide-react";

import { useViews } from "../hooks/use-views";

type ViewCounterProps = {
	slug: string;
};

export function ViewCounter({ slug }: ViewCounterProps) {
	const state = useViews(slug);

	return (
		<span role="status" aria-live="polite" className="inline-flex items-center gap-1.5 tabular-nums">
			<Eye className="size-3.25" aria-hidden />
			{state.status === "failed" && (
				<>
					<span aria-hidden>조회 –</span>
					<span className="sr-only">조회수를 불러오지 못했습니다</span>
				</>
			)}
			{state.status === "loading" && (
				<>
					<span aria-hidden className="inline-block h-3 w-10 rounded-6 bg-bg-muted" />
					<span className="sr-only">조회수 불러오는 중</span>
				</>
			)}
			{state.status === "loaded" && <>조회 {state.views.toLocaleString("ko-KR")}</>}
		</span>
	);
}
