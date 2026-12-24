"use client";

import { ProgressBar } from "@dev-blog/ui";
import { useEffect, useRef } from "react";

export function ReadingProgress() {
	const progressRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const progress = progressRef.current;
		if (!progress) return;

		let frameId: number | null = null;

		const update = () => {
			frameId = null;
			const { scrollHeight, clientHeight } = document.documentElement;
			const distance = scrollHeight - clientHeight;
			const ratio = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;

			progress.style.setProperty("--progress", String(ratio));
			const percent = String(Math.round(ratio * 100));
			if (progress.ariaValueNow !== percent) {
				progress.ariaValueNow = percent;
			}
		};

		const scheduleUpdate = () => {
			if (frameId === null) {
				frameId = requestAnimationFrame(update);
			}
		};

		const observer = new ResizeObserver(scheduleUpdate);

		observer.observe(document.body);
		window.addEventListener("scroll", scheduleUpdate, { passive: true });
		window.addEventListener("resize", scheduleUpdate);

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", scheduleUpdate);
			window.removeEventListener("resize", scheduleUpdate);

			if (frameId !== null) {
				cancelAnimationFrame(frameId);
			}
		};
	}, []);

	return (
		<div className="fixed inset-x-0 top-0 z-floating">
			<ProgressBar ref={progressRef} value={0} label="읽기 진행률" />
		</div>
	);
}
