"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

import { LightboxProvider } from "@/features/reading/components/lightbox-provider";

type BlogProvidersProps = {
	children: ReactNode;
};

export function BlogProviders({ children }: BlogProvidersProps) {
	return (
		<ThemeProvider attribute="class" enableColorScheme={false} defaultTheme="system" disableTransitionOnChange>
			<LightboxProvider>{children}</LightboxProvider>
		</ThemeProvider>
	);
}
