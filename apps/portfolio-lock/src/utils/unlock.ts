export type UnlockResult = "unlocked" | "wrong" | "blocked" | "failed";

export async function requestUnlock(password: string): Promise<UnlockResult> {
	const body = JSON.stringify({ password });
	let response: Response;

	try {
		response = await fetch(window.location.pathname, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body
		});
	} catch {
		console.warn("[portfolio-lock] 잠금 확인 중 네트워크 요청 실패");
		return "failed";
	}

	if (response.ok) return "unlocked";
	if (response.status === 401) return "wrong";
	if (response.status === 429) return "blocked";

	console.warn("[portfolio-lock] 잠금 확인 실패", response.status);
	return "failed";
}

export function consumePasswordParam() {
	const url = new URL(window.location.href);
	const password = url.searchParams.get("password");
	if (password === null) {
		return null;
	}

	url.searchParams.delete("password");
	window.history.replaceState(null, "", url);

	return password === "" ? null : password;
}
