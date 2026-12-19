import { cn, useClipboard } from "@dev-blog/ui";
import { Check, Copy } from "lucide-react";

import { FEEDBACK_DURATION_MS, STATUS_MESSAGE } from "../constants/copy-email-button";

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
