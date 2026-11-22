import { cn, Input } from "@dev-blog/ui";
import { ArrowRight } from "lucide-react";
import type { ChangeEvent, SubmitEvent } from "react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { shake } from "../utils/shake";
import type { UnlockResult } from "../utils/unlock";
import { requestUnlock } from "../utils/unlock";
import type { LockMessage } from "./unlock-message";
import { UnlockMessage } from "./unlock-message";

type PasswordSource = "typed" | "link";

const PASSWORD_INPUT_ID = "lock-password";
const MESSAGE_ID = "lock-message";

function toLockMessage(result: Exclude<UnlockResult, "unlocked">, source: PasswordSource): LockMessage {
	return result === "wrong" && source === "link" ? "linkRejected" : result;
}

type UnlockFormProps = {
	linkUnlock: Promise<UnlockResult> | null;
	onUnlock: () => Promise<void>;
};

export function UnlockForm({ linkUnlock, onUnlock }: UnlockFormProps) {
	const fieldRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	const [password, setPassword] = useState("");
	const [message, setMessage] = useState<LockMessage | null>(null);
	const [isChecking, setIsChecking] = useState(linkUnlock !== null);

	const isBlocked = message === "blocked";
	const isInvalid = message === "wrong" || message === "linkRejected";

	const showResult = (result: UnlockResult, source: PasswordSource) => {
		if (result === "unlocked") {
			onUnlock();
			return;
		}

		const next = toLockMessage(result, source);
		flushSync(() => {
			setIsChecking(false);
			setMessage(next);
			if (next === "wrong" || next === "blocked") {
				setPassword("");
			}
		});

		if (next === "wrong" && fieldRef.current) {
			shake(fieldRef.current);
		}

		if (next !== "blocked") {
			inputRef.current?.focus();
		}
	};

	const showLinkResult = useEffectEvent((result: UnlockResult) => showResult(result, "link"));

	useEffect(() => {
		if (linkUnlock === null) {
			return;
		}

		let isCurrent = true;
		linkUnlock.then((result) => {
			if (isCurrent) {
				showLinkResult(result);
			}
		});

		return () => {
			isCurrent = false;
		};
	}, [linkUnlock]);

	const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
		setPassword(event.target.value);
	};

	const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (password === "") {
			return;
		}

		setIsChecking(true);
		showResult(await requestUnlock(password), "typed");
	};

	return (
		<form onSubmit={handleSubmit} className="desktop:gap-3 flex flex-col items-center gap-5">
			<label htmlFor={PASSWORD_INPUT_ID} className="sr-only">
				비밀번호
			</label>
			<div ref={fieldRef} className={cn("w-70", isBlocked && "opacity-50")}>
				<Input
					ref={inputRef}
					id={PASSWORD_INPUT_ID}
					name="password"
					type="password"
					placeholder="비밀번호"
					autoComplete="current-password"
					autoFocus
					required
					value={password}
					onChange={handlePasswordChange}
					disabled={isChecking || isBlocked}
					invalid={isInvalid}
					aria-describedby={MESSAGE_ID}
					submitLabel="확인"
					submitIcon={<ArrowRight aria-hidden size={16} nonScalingStroke />}
					className={cn(
						isBlocked && "input-submit:disabled:opacity-100",
						message === "linkRejected" && "input-invalid-outline:border-accent-default"
					)}
				/>
			</div>
			<UnlockMessage id={MESSAGE_ID} message={message} />
		</form>
	);
}
