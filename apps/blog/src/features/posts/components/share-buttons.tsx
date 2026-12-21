"use client";

import { Button, Toast, useClipboard } from "@dev-blog/ui";
import { Check, Share2, X } from "lucide-react";

import { TOAST_DURATION_MS, TOAST_MESSAGE } from "../constants/share-buttons";

type ShareButtonsProps = {
	title: string;
	url: string;
};

export function ShareButtons({ title, url }: ShareButtonsProps) {
	const { copy, status } = useClipboard(TOAST_DURATION_MS);

	const handleShare = async () => {
		if (typeof navigator.share === "function") {
			try {
				await navigator.share({ title, url });
				return;
			} catch (error) {
				if (error instanceof Error && error.name === "AbortError") return;
			}
		}

		await copy(url);
	};

	return (
		<>
			<Button kind="gray" size="md" leadingIcon={<Share2 />} onClick={handleShare} aria-label="공유하기">
				공유
			</Button>

			<div className="pointer-events-none fixed bottom-20 left-1/2 z-toast w-max -translate-x-1/2 sm:bottom-8">
				<Toast
					open={status !== "idle"}
					message={status === "idle" ? "" : TOAST_MESSAGE[status]}
					icon={status === "failed" ? <X /> : <Check />}
				/>
			</div>
		</>
	);
}
