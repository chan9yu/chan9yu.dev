import path from "node:path";

import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants.js";

const WORKSPACE_ROOT = path.join(import.meta.dirname, "..", "..");

// Next는 요청 경로를 인코딩된 채로 비교해서 한글 경로는 인코딩해 둔다
const MOVED_SERIES_REDIRECT = {
	source: encodeURI("/series/항해-플러스-프론트엔드-6기"),
	destination: encodeURI("https://velog.io/@chan9yu/series/항해-플러스-프론트엔드-6기-WIL"),
	permanent: true
};

const GISCUS_ORIGIN = "https://giscus.app";
// React 개발 모드가 디버깅에 eval을 쓴다
const DEV_SCRIPT_SOURCE = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

const CONTENT_SECURITY_POLICY = [
	"default-src 'self'",
	`script-src 'self' 'unsafe-inline' ${GISCUS_ORIGIN}${DEV_SCRIPT_SOURCE}`,
	`style-src 'self' 'unsafe-inline' ${GISCUS_ORIGIN}`,
	"img-src 'self' blob: data:",
	// 포트폴리오 빌드가 작은 글꼴을 CSS 안에 data URI로 넣는다
	"font-src 'self' data:",
	`frame-src ${GISCUS_ORIGIN}`,
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'self'"
].join("; ");

const nextConfig: NextConfig = {
	cacheComponents: false,
	reactCompiler: true,
	poweredByHeader: false,
	images: {
		formats: ["image/avif", "image/webp"],
		remotePatterns: [
			{ protocol: "https", hostname: "avatars.githubusercontent.com", pathname: "/u/80776262" },
			{ protocol: "https", hostname: "velog.velcdn.com", pathname: "/images/chan9yu/**" }
		]
	},
	outputFileTracingRoot: WORKSPACE_ROOT,
	outputFileTracingIncludes: {
		"/portfolio/*": ["../portfolio/dist/**/*", "../portfolio-lock/dist/**/*"]
	},
	outputFileTracingExcludes: {
		"*": ["../../contents/**"]
	},
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{ key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
					{ key: "X-Frame-Options", value: "SAMEORIGIN" },
					{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
				]
			}
		];
	},
	async redirects() {
		const { readExternalPosts } = await import("./src/features/posts/server/read-external-posts.ts");
		const externalPostRedirects = readExternalPosts().map((post) => ({
			source: `/posts/${post.slug}`,
			destination: post.url,
			permanent: true
		}));

		return [...externalPostRedirects, MOVED_SERIES_REDIRECT];
	},
	turbopack: {
		root: WORKSPACE_ROOT,
		rules: {
			"*.svg": {
				loaders: ["@svgr/webpack"],
				as: "*.js"
			}
		}
	}
};

export default async function config(phase: string): Promise<NextConfig> {
	if (phase !== PHASE_PRODUCTION_BUILD) {
		return nextConfig;
	}

	const { getAllPosts } = await import("./src/features/posts/server/get-all-posts.ts");
	const { readExternalPosts } = await import("./src/features/posts/server/read-external-posts.ts");

	return {
		...nextConfig,
		compiler: {
			defineServer: {
				BLOG_PUBLIC_POSTS: JSON.stringify(getAllPosts({ shouldIncludePrivate: false })),
				BLOG_EXTERNAL_POSTS: JSON.stringify(readExternalPosts())
			}
		}
	};
}
