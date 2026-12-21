"use client";

import { cn } from "@dev-blog/ui";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { SCROLL_THRESHOLD } from "../constants/scroll-to-top";
import { FloatingActionButton } from "./floating-action-button";

export function ScrollToTop() {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsVisible(window.scrollY > SCROLL_THRESHOLD);
		};

		handleScroll();

		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	const handleClick = () => {
		window.scrollTo({ top: 0, behavior: "auto" });
	};

	return (
		<div
			inert={!isVisible}
			className={cn(
				"fixed right-4 bottom-4 z-floating transition-opacity duration-base print:hidden",
				isVisible ? "opacity-100" : "pointer-events-none opacity-0"
			)}
		>
			<FloatingActionButton label="맨 위로 이동" onClick={handleClick} icon={<ArrowUp />} />
		</div>
	);
}
