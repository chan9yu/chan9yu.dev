export const LOCK_SEGMENT = "_lock";
export const PASSWORD_PARAM = "password";

export const UNLOCK_HTTP_STATUS = {
	unlocked: 200,
	wrong: 401,
	blocked: 429
} as const;
