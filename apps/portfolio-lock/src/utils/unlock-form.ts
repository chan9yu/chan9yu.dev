import type { UnlockResult } from "./unlock";

type UnlockFailure = Exclude<UnlockResult, "unlocked">;

export type PasswordSource = "typed" | "link";
export type LockMessage = UnlockFailure | "linkRejected";

export const PASSWORD_INPUT_ID = "lock-password";
export const MESSAGE_ID = "lock-message";

export function toLockMessage(result: UnlockFailure, source: PasswordSource): LockMessage {
	return result === "wrong" && source === "link" ? "linkRejected" : result;
}
