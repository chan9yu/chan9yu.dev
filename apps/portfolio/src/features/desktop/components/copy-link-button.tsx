import { cn, useClipboard } from "@dev-blog/ui";
import { Check, CircleAlert, LinkIcon } from "lucide-react";
import { useHref } from "react-router";

import { COPY_STATUS_MESSAGE, FEEDBACK_DURATION_MS } from "../constants/copy-link-button";

type CopyLinkButtonProps = {
	to: string;
};

export function CopyLinkButton({ to }: CopyLinkButtonProps) {
	const href = useHref(to);
	const { copy, status } = useClipboard(FEEDBACK_DURATION_MS);

	const handleCopyLink = () => {
		void copy(new URL(href, window.location.origin).href);
	};

	return (
		<>
			<button
				type="button"
				onClick={handleCopyLink}
				className={cn(
					"flex h-7 items-center gap-1.5 rounded-8 px-2",
					"text-caption-md text-text-secondary",
					"cursor-pointer hover:text-text-primary focus-visible:control-focus"
				)}
			>
				{status === "idle" && <LinkIcon aria-hidden size={14} nonScalingStroke />}
				{status === "copied" && <Check aria-hidden size={14} nonScalingStroke />}
				{status === "failed" && <CircleAlert aria-hidden size={14} nonScalingStroke />}
				{status === "failed" ? "복사 실패" : "링크 복사"}
			</button>
			<span role="status" className="sr-only">
				{COPY_STATUS_MESSAGE[status]}
			</span>
		</>
	);
}
