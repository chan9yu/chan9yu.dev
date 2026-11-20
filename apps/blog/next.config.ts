import path from "node:path";

import type { NextConfig } from "next";

const WORKSPACE_ROOT = path.join(__dirname, "..", "..");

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
		"*": ["../../contents/**/images/**"]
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

export default nextConfig;
