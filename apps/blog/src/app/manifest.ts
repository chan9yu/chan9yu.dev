import type { MetadataRoute } from "next";

import { SITE_METADATA } from "@/shared/config/site";

export default function manifest(): MetadataRoute.Manifest {
	return {
		id: "/",
		name: SITE_METADATA.title,
		short_name: SITE_METADATA.name,
		description: SITE_METADATA.description,
		lang: "ko",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: SITE_METADATA.backgroundColor,
		theme_color: SITE_METADATA.themeColor,
		icons: [
			{ src: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ src: "/favicons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
			{ src: "/favicons/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
			{ src: "/favicons/android-chrome-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
			{ src: "/favicons/android-chrome-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
		]
	};
}
