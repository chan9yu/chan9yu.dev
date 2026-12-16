import { tv } from "@dev-blog/ui";

import { INTRO_TEXT, MESSAGE_TEXTS } from "../constants/unlock-message";
import type { LockMessage } from "../utils/unlock-form";

const unlockMessage = tv({
	base: "w-70 text-center text-caption-md break-keep desktop:w-75",
	variants: {
		tone: {
			intro: "font-normal text-desktop-text-dim",
			linkRejected: "font-medium text-desktop-text",
			error: "font-medium text-danger"
		}
	}
});

type UnlockMessageProps = {
	id: string;
	message: LockMessage | null;
};

export function UnlockMessage({ id, message }: UnlockMessageProps) {
	const isError = message !== null && message !== "linkRejected";
	const tone = isError ? "error" : (message ?? "intro");

	return (
		<p id={id} role="status" className={unlockMessage({ tone })}>
			{message === null ? INTRO_TEXT : MESSAGE_TEXTS[message]}
		</p>
	);
}
