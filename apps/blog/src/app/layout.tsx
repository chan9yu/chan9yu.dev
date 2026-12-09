import "@/shared/styles/globals.css";

import { cn } from "@dev-blog/ui";
import { colorSchemeScript } from "@dev-blog/ui/color-scheme";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";

import { Footer } from "@/features/layout/components/footer";
import { Header } from "@/features/layout/components/header";
import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { LightboxProvider } from "@/features/reading/components/lightbox-provider";
import { SearchTrigger } from "@/features/search/components/search-trigger";
import { ScrollToTop } from "@/shared/components/scroll-to-top";
import { getSiteUrl, OG_DEFAULT_IMAGE, SITE_METADATA } from "@/shared/config/site";
import { isExternalPost } from "@/shared/lib/post-link";

const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const NAVER_SITE_VERIFICATION = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION?.trim();

const verification: Metadata["verification"] = {
	...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
	...(NAVER_SITE_VERIFICATION ? { other: { "naver-site-verification": NAVER_SITE_VERIFICATION } } : {})
};

export const metadata: Metadata = {
	metadataBase: new URL(getSiteUrl()),
	title: {
		default: SITE_METADATA.title,
		template: `%s | ${SITE_METADATA.name}`
	},
	description: SITE_METADATA.description,
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
			"max-video-preview": -1
		}
	},
	verification,
	alternates: {
		canonical: "/",
		types: {
			"application/rss+xml": "/rss"
		}
	},
	openGraph: {
		type: "website",
		siteName: SITE_METADATA.siteName,
		locale: SITE_METADATA.locale,
		url: "/",
		title: SITE_METADATA.title,
		description: SITE_METADATA.description,
		images: [{ ...OG_DEFAULT_IMAGE, alt: SITE_METADATA.title }]
	},
	twitter: {
		card: "summary_large_image",
		title: SITE_METADATA.title,
		description: SITE_METADATA.description,
		images: [OG_DEFAULT_IMAGE.url]
	},
	icons: {
		icon: [
			{ url: "/favicon.ico", sizes: "any" },
			{ url: "/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
			{ url: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" }
		],
		apple: [{ url: "/favicons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
	}
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#14161c" }
	]
};

type RootLayoutProps = {
	children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
	const searchablePosts = getListedPosts().map((post) => ({
		slug: post.slug,
		title: post.title,
		description: post.description,
		tags: post.tags,
		date: post.date,
		...(isExternalPost(post) && { url: post.url })
	}));

	return (
		<html lang="ko" data-scroll-behavior="smooth" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
			</head>
			<body className="flex min-h-screen flex-col bg-bg-default font-sans text-text-primary antialiased">
				<LightboxProvider>
					<a
						href="#main-content"
						className={cn(
							"fixed -top-16 left-4 z-floating inline-flex h-11 items-center px-4",
							"rounded-8 border border-border-default bg-bg-default",
							"text-label-md text-text-primary",
							"focus-visible:top-4 print:hidden"
						)}
					>
						본문 바로가기
					</a>
					<Suspense
						fallback={
							<div
								aria-hidden
								className="sticky top-0 z-sticky h-(--header-height) border-b border-border-subtle bg-bg-default"
							/>
						}
					>
						<Header searchSlot={<SearchTrigger posts={searchablePosts} />} />
					</Suspense>
					<main id="main-content" tabIndex={-1} className="flex-1">
						{children}
					</main>
					<Footer />
					<ScrollToTop />
				</LightboxProvider>
				{process.env.VERCEL ? (
					<>
						<Analytics />
						<SpeedInsights />
					</>
				) : null}
			</body>
		</html>
	);
}
