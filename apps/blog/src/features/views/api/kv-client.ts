const VIEWS_ENDPOINT = "/api/views";

type ViewsResponse = {
	views: number;
};

function isViewsResponse(value: unknown): value is ViewsResponse {
	return typeof value === "object" && value !== null && "views" in value && typeof value.views === "number";
}

export async function fetchPostViewsOrNull(slug: string) {
	try {
		const response = await fetch(`${VIEWS_ENDPOINT}?slug=${encodeURIComponent(slug)}`, { cache: "no-store" });
		if (!response.ok) {
			console.warn(`[views] GET ${slug} 요청 실패: ${response.status}`);
			return null;
		}

		const data: unknown = await response.json();
		if (!isViewsResponse(data)) {
			console.warn(`[views] GET ${slug} 응답에 올바른 조회수가 없습니다`);
			return null;
		}

		return data.views;
	} catch (error) {
		console.warn(`[views] GET ${slug} 요청 또는 응답 처리 실패`, error);
		return null;
	}
}

export async function incrementPostViews(slug: string) {
	try {
		const response = await fetch(VIEWS_ENDPOINT, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ slug })
		});

		if (!response.ok) {
			console.warn(`[views] POST ${slug} 요청 실패: ${response.status}`);
		}
	} catch (error) {
		console.warn(`[views] POST ${slug} 네트워크 오류`, error);
	}
}
