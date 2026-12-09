"use client";

import { cn } from "@dev-blog/ui";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { FloatingActionButton } from "./floating-action-button";

const SCROLL_THRESHOLD = 300;

export function ScrollToTop() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setVisible(window.scrollY > SCROLL_THRESHOLD);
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
			inert={!visible}
			className={cn(
				"fixed right-4 bottom-4 z-floating transition-opacity duration-base print:hidden",
				visible ? "opacity-100" : "pointer-events-none opacity-0"
			)}
		>
			<FloatingActionButton label="맨 위로 이동" onClick={handleClick} icon={<ArrowUp />} />
		</div>
	);
}
