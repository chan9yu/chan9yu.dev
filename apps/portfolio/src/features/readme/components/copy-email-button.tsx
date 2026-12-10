import { cn } from "@dev-blog/ui";
import { Check, Copy } from "lucide-react";

import type { CopyStatus } from "../../../shared/hooks/use-clipboard";
import { useClipboard } from "../../../shared/hooks/use-clipboard";

const FEEDBACK_DURATION_MS = 2000;

const STATUS_MESSAGE: Record<CopyStatus, string> = {
	idle: "",
	copied: "복사했습니다",
	failed: "복사하지 못했습니다"
};

type CopyEmailButtonProps = {
	email: string;
};

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
	const { copy, status } = useClipboard(FEEDBACK_DURATION_MS);
	const Icon = status === "copied" ? Check : Copy;

	const handleCopyEmail = () => {
		void copy(email);
	};

	return (
		<>
			<button
				type="button"
				aria-label="메일 주소 복사"
				onClick={handleCopyEmail}
				className={cn(
					"grid size-7 shrink-0 place-items-center",
					"rounded-8 text-text-tertiary",
					"cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
				)}
			>
				<Icon aria-hidden size={16} nonScalingStroke strokeWidth={2} />
			</button>
			<span role="status" className="text-caption-md text-text-tertiary">
				{STATUS_MESSAGE[status]}
			</span>
		</>
	);
}
