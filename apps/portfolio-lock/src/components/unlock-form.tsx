import { cn, Input } from "@dev-blog/ui";
import { ArrowRight } from "lucide-react";

import { useUnlockForm } from "../hooks/use-unlock-form";
import type { UnlockResult } from "../utils/unlock";
import { MESSAGE_ID, PASSWORD_INPUT_ID } from "../utils/unlock-form";
import { UnlockMessage } from "./unlock-message";

type UnlockFormProps = {
	linkUnlockRequest: Promise<UnlockResult> | null;
	onUnlock: () => Promise<void>;
};

export function UnlockForm({ linkUnlockRequest, onUnlock }: UnlockFormProps) {
	const { passwordFieldRef, message, isBlocked, handleSubmit, inputProps } = useUnlockForm(linkUnlockRequest, onUnlock);

	return (
		<form onSubmit={handleSubmit} className="flex flex-col items-center gap-5 desktop:gap-3">
			<label htmlFor={PASSWORD_INPUT_ID} className="sr-only">
				비밀번호
			</label>
			<div ref={passwordFieldRef} className={cn("w-70", isBlocked && "opacity-50")}>
				<Input
					{...inputProps}
					id={PASSWORD_INPUT_ID}
					name="password"
					type="password"
					placeholder="비밀번호"
					autoComplete="current-password"
					autoFocus
					required
					aria-describedby={MESSAGE_ID}
					submitLabel="확인"
					submitIcon={<ArrowRight aria-hidden size={16} nonScalingStroke />}
					classNames={{
						submit: isBlocked ? "disabled:opacity-100" : undefined,
						outline: message === "linkRejected" ? "peer-aria-invalid:border-accent-default" : undefined
					}}
				/>
			</div>
			<UnlockMessage id={MESSAGE_ID} message={message} />
		</form>
	);
}
