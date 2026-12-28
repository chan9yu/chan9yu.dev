import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

import type { NextRequest } from "next/server";

const MISSING_FILE_CODES = new Set(["ENOENT", "ENOTDIR", "EISDIR"]);

const BASE_HEADERS = {
	"x-robots-tag": "noindex, nofollow"
} as const;

export const NO_STORE_HEADERS = {
	...BASE_HEADERS,
	"cache-control": "private, no-store"
} as const;

const REVALIDATE_HEADERS = {
	...BASE_HEADERS,
	"cache-control": "private, no-cache"
} as const;

const CONTENT_TYPES: Record<string, string> = {
	".html": "text/html; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".svg": "image/svg+xml",
	".png": "image/png",
	".jpg": "image/jpeg",
	".webp": "image/webp",
	".avif": "image/avif",
	".ico": "image/x-icon",
	".woff2": "font/woff2",
	".mp4": "video/mp4",
	".pdf": "application/pdf"
};

export function portfolioDist(...segments: string[]) {
	return path.join(process.cwd(), "..", "portfolio", "dist", ...segments);
}

export function lockDist(...segments: string[]) {
	return path.join(process.cwd(), "..", "portfolio-lock", "dist", ...segments);
}

export function isSafeSegment(segment: string) {
	return segment !== "" && segment !== "." && segment !== ".." && !/[/\\\0]/.test(segment);
}

export function isFileRequest(segments: readonly string[]) {
	const last = segments.at(-1);
	return last !== undefined && last.includes(".");
}

function isMissingFile(error: unknown) {
	return error instanceof Error && "code" in error && MISSING_FILE_CODES.has(String(error.code));
}

async function readFileIfExists(filePath: string) {
	try {
		return await readFile(filePath);
	} catch (error) {
		if (isMissingFile(error)) return null;
		throw error;
	}
}

function contentTypeOf(filePath: string) {
	const contentType = CONTENT_TYPES[path.extname(filePath)];
	if (contentType === undefined) {
		console.warn(
			`[portfolio] ${path.basename(filePath)}에 맞는 Content-Type이 없어 application/octet-stream으로 보낸다`
		);
		return "application/octet-stream";
	}

	return contentType;
}

function entityTag(body: Uint8Array) {
	return `"${createHash("sha256").update(body).digest("base64url")}"`;
}

function matchesEntityTag(request: NextRequest, etag: string) {
	const ifNoneMatch = request.headers.get("if-none-match");
	if (ifNoneMatch === null) {
		return false;
	}

	return ifNoneMatch.split(",").some((value) => {
		const candidate = value.trim();
		return candidate === "*" || candidate.replace(/^W\//, "") === etag;
	});
}

function rangeResponse(request: NextRequest, body: Uint8Array, etag: string, filePath: string) {
	const size = body.byteLength;
	const headers = new Headers({
		...REVALIDATE_HEADERS,
		etag,
		"content-type": contentTypeOf(filePath),
		"accept-ranges": "bytes"
	});
	if (path.extname(filePath) === ".pdf") {
		headers.set(
			"content-disposition",
			`inline; filename="resume.pdf"; filename*=UTF-8''${encodeURIComponent("여찬규_이력서.pdf")}`
		);
	}
	const ifRange = request.headers.get("if-range");
	const range = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/i);
	const isReversed = Boolean(range && range[1] && range[2] && Number(range[1]) > Number(range[2]));
	if (
		isReversed ||
		request.method !== "GET" ||
		(ifRange !== null && ifRange !== etag) ||
		!range ||
		(!range[1] && !range[2])
	) {
		headers.set("content-length", String(size));
		return new Response(new Uint8Array(body), { headers });
	}

	const [, first, last] = range;
	const start = first ? Number(first) : Math.max(0, size - Number(last));
	const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
	if (start > end) {
		headers.set("content-range", `bytes */${size}`);
		return new Response(null, { status: 416, headers });
	}

	headers.set("content-range", `bytes ${start}-${end}/${size}`);
	headers.set("content-length", String(end - start + 1));
	return new Response(new Uint8Array(body.subarray(start, end + 1)), { status: 206, headers });
}

function fileResponse(request: NextRequest, filePath: string, body: Uint8Array, status: number) {
	const etag = entityTag(body);

	if (status === 200 && matchesEntityTag(request, etag)) {
		return new Response(null, {
			status: 304,
			headers: {
				...REVALIDATE_HEADERS,
				etag
			}
		});
	}

	if (status === 200 && [".mp4", ".pdf"].includes(path.extname(filePath))) {
		return rangeResponse(request, body, etag, filePath);
	}

	return new Response(new Uint8Array(body), {
		status,
		headers: {
			...REVALIDATE_HEADERS,
			etag,
			"content-type": contentTypeOf(filePath)
		}
	});
}

export async function serveFile(request: NextRequest, root: string, segments: readonly string[]) {
	const filePath = path.join(root, ...segments);
	const body = await readFileIfExists(filePath);
	if (body === null) {
		return new Response(null, { status: 404, headers: NO_STORE_HEADERS });
	}

	return fileResponse(request, filePath, body, 200);
}

export async function serveHtml(request: NextRequest, filePath: string, status: number) {
	return fileResponse(request, filePath, await readFile(filePath), status);
}
