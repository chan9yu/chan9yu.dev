"use client";

import { useEffect, useState } from "react";

export type CopyStatus = "idle" | "copied" | "failed";

export function useClipboard(feedbackDurationMs: number) {
	const [status, setStatus] = useState<CopyStatus>("idle");
	const [copyCount, setCopyCount] = useState(0);

	useEffect(() => {
		if (status === "idle") {
			return;
		}

		const resetTimer = window.setTimeout(() => {
			setStatus("idle");
		}, feedbackDurationMs);

		return () => {
			window.clearTimeout(resetTimer);
		};
	}, [status, copyCount, feedbackDurationMs]);

	const copy = async (text: string) => {
		try {
			await navigator.clipboard.writeText(text);
			setStatus("copied");
		} catch (error) {
			console.warn("[ui] 클립보드에 복사하지 못했다", error);
			setStatus("failed");
		}

		setCopyCount((count) => count + 1);
	};

	return {
		copy,
		status
	};
}
