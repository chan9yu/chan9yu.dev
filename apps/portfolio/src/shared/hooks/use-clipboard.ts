import { useEffect, useState } from "react";

export type CopyStatus = "idle" | "copied" | "failed";

export function useClipboard(feedbackDurationMs: number) {
	const [status, setStatus] = useState<CopyStatus>("idle");

	useEffect(() => {
		if (status === "idle") {
			return;
		}

		const resetTimer = window.setTimeout(() => setStatus("idle"), feedbackDurationMs);
		return () => window.clearTimeout(resetTimer);
	}, [status, feedbackDurationMs]);

	async function copy(text: string) {
		try {
			await navigator.clipboard.writeText(text);
			setStatus("copied");
		} catch (error) {
			console.warn("[portfolio] 클립보드에 복사하지 못했다", error);
			setStatus("failed");
		}
	}

	return { copy, status };
}
