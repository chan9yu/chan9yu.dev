"use client";

import { useColorScheme } from "@dev-blog/ui";
import { useEffect, useEffectEvent, useRef, useState } from "react";

import { GISCUS_ORIGIN, GISCUS_SCRIPT_SRC } from "../constants/giscus";
import { readGiscusConfig } from "../utils/read-giscus-config";

export function useGiscus(slug: string, isPrivate: boolean) {
	const containerRef = useRef<HTMLElement>(null);

	const [shouldLoad, setShouldLoad] = useState(false);
	const [config] = useState(readGiscusConfig);

	const { colorScheme } = useColorScheme();
	const getInitialTheme = useEffectEvent(() => colorScheme ?? "light");

	useEffect(() => {
		const container = containerRef.current;
		if (isPrivate || !container || !config) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					setShouldLoad(true);
					observer.disconnect();
				}
			},
			{ rootMargin: "200px" }
		);

		observer.observe(container);

		return () => {
			observer.disconnect();
		};
	}, [config, isPrivate]);

	useEffect(() => {
		if (!shouldLoad || !config) return;
		const container = containerRef.current;
		if (!container) return;

		const script = document.createElement("script");
		script.src = GISCUS_SCRIPT_SRC;
		script.async = true;
		script.crossOrigin = "anonymous";
		script.dataset.repo = config.repo;
		script.dataset.repoId = config.repoId;
		script.dataset.category = config.category;
		script.dataset.categoryId = config.categoryId;
		script.dataset.mapping = "specific";
		script.dataset.term = `posts/${slug}`;
		script.dataset.strict = "1";
		script.dataset.reactionsEnabled = "1";
		script.dataset.emitMetadata = "0";
		script.dataset.inputPosition = "bottom";
		script.dataset.theme = getInitialTheme();
		script.dataset.lang = "ko";
		script.dataset.loading = "lazy";

		container.appendChild(script);

		return () => {
			script.remove();
			container.querySelector("iframe.giscus-frame")?.remove();
		};
	}, [shouldLoad, slug, config]);

	useEffect(() => {
		if (!shouldLoad || !config) return;
		const iframe = containerRef.current?.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
		if (!iframe?.contentWindow) return;

		iframe.contentWindow.postMessage({ giscus: { setConfig: { theme: colorScheme ?? "light" } } }, GISCUS_ORIGIN);
	}, [colorScheme, shouldLoad, config]);

	return {
		containerRef,
		isConfigured: config !== null,
		shouldLoad
	};
}
