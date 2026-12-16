import type { ChangeEvent, SubmitEvent } from "react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { shake } from "../utils/shake";
import type { UnlockResult } from "../utils/unlock";
import { requestUnlock } from "../utils/unlock";
import type { LockMessage, PasswordSource } from "../utils/unlock-form";
import { toLockMessage } from "../utils/unlock-form";

export function useUnlockForm(linkUnlockRequest: Promise<UnlockResult> | null, onUnlock: () => Promise<void>) {
	const passwordFieldRef = useRef<HTMLDivElement>(null);
	const passwordInputRef = useRef<HTMLInputElement>(null);

	const [password, setPassword] = useState("");
	const [message, setMessage] = useState<LockMessage | null>(null);
	const [isCheckingPassword, setIsCheckingPassword] = useState(linkUnlockRequest !== null);

	const isBlocked = message === "blocked";
	const isInvalid = message === "wrong" || message === "linkRejected";

	const handleUnlockResult = (result: UnlockResult, source: PasswordSource) => {
		if (result === "unlocked") {
			onUnlock();
			return;
		}

		const nextMessage = toLockMessage(result, source);
		flushSync(() => {
			setIsCheckingPassword(false);
			setMessage(nextMessage);
			if (nextMessage === "wrong" || nextMessage === "blocked") {
				setPassword("");
			}
		});

		if (nextMessage === "wrong" && passwordFieldRef.current) {
			shake(passwordFieldRef.current);
		}

		if (nextMessage !== "blocked") {
			passwordInputRef.current?.focus();
		}
	};

	const handleLinkUnlockResult = useEffectEvent((result: UnlockResult) => handleUnlockResult(result, "link"));

	useEffect(() => {
		if (linkUnlockRequest === null) {
			return;
		}

		let isCurrent = true;
		linkUnlockRequest.then((result) => {
			if (isCurrent) {
				handleLinkUnlockResult(result);
			}
		});

		return () => {
			isCurrent = false;
		};
	}, [linkUnlockRequest]);

	const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
		setPassword(event.target.value);
	};

	const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (password === "") {
			return;
		}

		setIsCheckingPassword(true);
		handleUnlockResult(await requestUnlock(password), "typed");
	};

	return {
		passwordFieldRef,
		message,
		isBlocked,
		handleSubmit,
		inputProps: {
			ref: passwordInputRef,
			value: password,
			onChange: handlePasswordChange,
			disabled: isCheckingPassword || isBlocked,
			isInvalid
		}
	};
}
