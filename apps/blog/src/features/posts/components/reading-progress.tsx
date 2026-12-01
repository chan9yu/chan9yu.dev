"use client";

import { useEffect, useRef } from "react";

const BAR_STYLE = { transform: "scaleX(var(--reading-progress, 0))" };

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
			progress.style.setProperty("--reading-progress", String(ratio));
			const percent = String(Math.round(ratio * 100));
			if (progress.ariaValueNow !== percent) progress.ariaValueNow = percent;
		};

		const scheduleUpdate = () => {
			if (frameId === null) frameId = requestAnimationFrame(update);
		};

		const observer = new ResizeObserver(scheduleUpdate);
		observer.observe(document.body);
		window.addEventListener("scroll", scheduleUpdate, { passive: true });
		window.addEventListener("resize", scheduleUpdate);

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", scheduleUpdate);
			window.removeEventListener("resize", scheduleUpdate);
			if (frameId !== null) cancelAnimationFrame(frameId);
		};
	}, []);

	return (
		<div
			ref={progressRef}
			className="z-floating fixed inset-x-0 top-0"
			role="progressbar"
			aria-label="읽기 진행률"
			aria-valuenow={0}
			aria-valuemin={0}
			aria-valuemax={100}
		>
			<div className="bg-accent h-1 w-full origin-left transition-transform will-change-transform" style={BAR_STYLE} />
			<div
				aria-hidden
				className="bg-accent pointer-events-none absolute inset-x-0 top-0 h-1 w-full origin-left opacity-50 blur-md transition-transform will-change-transform"
				style={BAR_STYLE}
			/>
		</div>
	);
}
