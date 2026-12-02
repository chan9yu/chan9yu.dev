import { type NextRequest, NextResponse } from "next/server";

import { isUnlocked, SESSION_COOKIE, verifyPassword } from "@/features/portfolio/server/access";
import {
	isFileRequest,
	isSafeSegment,
	lockDist,
	NO_STORE_HEADERS,
	portfolioDist,
	serveFile,
	serveHtml
} from "@/features/portfolio/server/files";

type PortfolioRouteContext = { params: Promise<{ path?: string[] }> };

const LOCK_SEGMENT = "_lock";
const PASSWORD_PARAM = "password";
const UNLOCK_HTTP_STATUS = { unlocked: 200, wrong: 401, blocked: 429 } as const;

export async function getPortfolio(request: NextRequest, { params }: PortfolioRouteContext) {
	const segments = (await params).path ?? [];
	if (!segments.every(isSafeSegment)) {
		return new Response(null, { status: 404, headers: NO_STORE_HEADERS });
	}

	if (segments[0] === LOCK_SEGMENT) {
		return serveFile(request, lockDist(), segments.slice(1));
	}

	const fileRequest = isFileRequest(segments);

	if (!isUnlocked(request)) {
		return fileRequest
			? new Response(null, { status: 401, headers: NO_STORE_HEADERS })
			: serveHtml(request, lockDist("index.html"), 401);
	}

	if (fileRequest) {
		return serveFile(request, portfolioDist(), segments);
	}

	if (request.nextUrl.searchParams.has(PASSWORD_PARAM)) {
		const withoutPassword = request.nextUrl.clone();
		withoutPassword.searchParams.delete(PASSWORD_PARAM);
		return NextResponse.redirect(withoutPassword, { status: 303, headers: NO_STORE_HEADERS });
	}

	return serveHtml(request, portfolioDist("index.html"), 200);
}

export async function unlockPortfolio(request: NextRequest) {
	const result = await verifyPassword(request);
	if (result.status === "invalid") {
		return NextResponse.json({ error: "invalid body" }, { status: 400, headers: NO_STORE_HEADERS });
	}

	const status = UNLOCK_HTTP_STATUS[result.status];
	const response = NextResponse.json({ status: result.status }, { status, headers: NO_STORE_HEADERS });
	if (result.status !== "unlocked") return response;
	response.cookies.set({
		name: SESSION_COOKIE,
		value: result.token,
		httpOnly: true,
		secure: request.nextUrl.protocol === "https:",
		sameSite: "lax",
		path: "/portfolio"
	});

	return response;
}
