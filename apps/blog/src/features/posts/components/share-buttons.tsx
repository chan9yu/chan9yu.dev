"use client";

import { Button, Toast } from "@dev-blog/ui";
import { Check, Share2, X } from "lucide-react";
import { useEffect, useState } from "react";

const TOAST_DURATION_MS = 2000;

const TOAST_MESSAGE = {
	copied: "링크가 복사되었습니다",
	failed: "링크를 복사하지 못했습니다"
} as const;

type ToastKind = keyof typeof TOAST_MESSAGE;

type ToastState = {
	kind: ToastKind;
	id: number;
};

type ShareButtonsProps = {
	title: string;
	url: string;
};

export function ShareButtons({ title, url }: ShareButtonsProps) {
	const [toast, setToast] = useState<ToastState | null>(null);
	const toastId = toast?.id;

	useEffect(() => {
		if (toastId === undefined) return;
		const timerId = window.setTimeout(() => setToast(null), TOAST_DURATION_MS);
		return () => window.clearTimeout(timerId);
	}, [toastId]);

	function showToast(kind: ToastKind) {
		setToast((previous) => ({ kind, id: (previous?.id ?? 0) + 1 }));
	}

	const handleShare = async () => {
		if (typeof navigator.share === "function") {
			try {
				await navigator.share({ title, url });
				return;
			} catch (error) {
				if (error instanceof Error && error.name === "AbortError") return;
			}
		}

		try {
			await navigator.clipboard.writeText(url);
			showToast("copied");
		} catch (error) {
			console.warn("[share] clipboard write failed", error);
			showToast("failed");
		}
	};

	return (
		<>
			<Button kind="gray" size="md" leadingIcon={<Share2 />} onClick={handleShare} aria-label="공유하기">
				공유
			</Button>

			<div className="pointer-events-none fixed bottom-20 left-1/2 z-toast w-max -translate-x-1/2 sm:bottom-8">
				<Toast
					open={toast !== null}
					message={toast ? TOAST_MESSAGE[toast.kind] : ""}
					icon={toast?.kind === "failed" ? <X /> : <Check />}
				/>
			</div>
		</>
	);
}
