import path from "node:path";

import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants.js";

const WORKSPACE_ROOT = path.join(import.meta.dirname, "..", "..");

const nextConfig: NextConfig = {
	cacheComponents: false,
	reactCompiler: true,
	poweredByHeader: false,
	images: {
		formats: ["image/avif", "image/webp"],
		remotePatterns: [{ protocol: "https", hostname: "avatars.githubusercontent.com" }]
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
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
					{ key: "X-Frame-Options", value: "SAMEORIGIN" },
					{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
				]
			}
		];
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
	if (phase !== PHASE_PRODUCTION_BUILD) return nextConfig;

	const { getAllPosts } = await import("./src/features/posts/server/get-all-posts.ts");
	const publicPosts = getAllPosts({ includePrivate: false });
	return {
		...nextConfig,
		compiler: { defineServer: { BLOG_PUBLIC_POSTS: JSON.stringify(publicPosts) } }
	};
}
