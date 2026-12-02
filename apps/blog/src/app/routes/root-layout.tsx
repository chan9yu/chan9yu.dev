import "@/app/styles/globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";

import { BlogProviders } from "@/app/providers/blog-providers";
import { Footer } from "@/features/navigation/components/footer";
import { Header } from "@/features/navigation/components/header";
import { MobileMenu } from "@/features/navigation/components/mobile-menu";
import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { SearchTrigger } from "@/features/search/components/search-trigger";
import { ThemeSwitcher } from "@/features/theme/components/theme-switcher";
import { ScrollReset } from "@/shared/components/scroll-reset";
import { ScrollToTop } from "@/shared/components/scroll-to-top";
import { getSiteUrl, OG_DEFAULT_IMAGE, siteMetadata } from "@/shared/config/site";
import { isExternalPost } from "@/shared/lib/post-link";

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const naverSiteVerification = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION?.trim();

const verification: Metadata["verification"] = {
	...(googleSiteVerification ? { google: googleSiteVerification } : {}),
	...(naverSiteVerification ? { other: { "naver-site-verification": naverSiteVerification } } : {})
};

export const rootMetadata: Metadata = {
	metadataBase: new URL(getSiteUrl()),
	title: {
		default: siteMetadata.title,
		template: `%s | ${siteMetadata.name}`
	},
	description: siteMetadata.description,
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
		siteName: siteMetadata.siteName,
		locale: siteMetadata.locale,
		url: "/",
		title: siteMetadata.title,
		description: siteMetadata.description,
		images: [{ ...OG_DEFAULT_IMAGE, alt: siteMetadata.title }]
	},
	twitter: {
		card: "summary_large_image",
		title: siteMetadata.title,
		description: siteMetadata.description,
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

export const rootViewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#09090b" }
	]
};

type RootLayoutProps = {
	children: ReactNode;
};

export function RootLayout({ children }: RootLayoutProps) {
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
			<body className="bg-background text-foreground flex min-h-screen flex-col font-sans antialiased">
				<BlogProviders>
					<ScrollReset />
					<a
						href="#main-content"
						className="focus-visible:ring-ring bg-card border-border text-foreground z-floating transition-position fixed -top-16 left-4 inline-flex h-11 items-center rounded-md border px-4 text-sm font-medium focus-visible:top-4 focus-visible:ring-2 focus-visible:outline-none print:hidden"
					>
						본문 바로가기
					</a>
					<Suspense
						fallback={
							<div
								aria-hidden
								className="border-border-subtle bg-background z-sticky sticky top-0 h-(--header-height) border-b"
							/>
						}
					>
						<Header
							searchSlot={<SearchTrigger posts={searchablePosts} />}
							themeSlot={<ThemeSwitcher />}
							mobileMenuSlot={<MobileMenu />}
						/>
					</Suspense>
					<main id="main-content" tabIndex={-1} className="flex-1">
						{children}
					</main>
					<Footer />
					<ScrollToTop />
				</BlogProviders>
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
