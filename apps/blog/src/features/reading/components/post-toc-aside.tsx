"use client";

import type { TocItem } from "@dev-blog/mdx/plugins";
import { IconButton } from "@dev-blog/ui";
import { cn } from "@dev-blog/ui";
import { ChevronLeft, X } from "lucide-react";
import { useState } from "react";

import { Toc } from "./toc";

type PostTocAsideProps = {
	items: TocItem[];
};

export function PostTocAside({ items }: PostTocAsideProps) {
	const [isOpen, setIsOpen] = useState(true);

	const handleOpen = () => setIsOpen(true);
	const handleClose = () => setIsOpen(false);

	if (items.length === 0) {
		return null;
	}

	return (
		<div
			id="post-toc"
			className={cn(
				"relative hidden lg:sticky lg:top-(--sticky-offset) lg:block lg:self-start",
				"lg:transition-rail lg:duration-base",
				isOpen ? "lg:ml-14 lg:w-58" : "lg:ml-0 lg:w-13 lg:overflow-hidden"
			)}
		>
			<div data-toc-panel="" data-open={isOpen} className={cn("w-58 space-y-3", !isOpen && "absolute top-0 right-0")}>
				<div className="flex justify-end">
					<IconButton label="목차 닫기" icon={<X />} onClick={handleClose} aria-expanded aria-controls="post-toc" />
				</div>
				<Toc items={items} />
			</div>

			<div data-toc-opener="" data-open={!isOpen} className="flex w-13 justify-center">
				<IconButton
					label="목차 열기"
					icon={<ChevronLeft />}
					onClick={handleOpen}
					aria-expanded={false}
					aria-controls="post-toc"
				/>
			</div>
		</div>
	);
}
