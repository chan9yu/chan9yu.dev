"use client";

import { Dialog, DialogTitle } from "@dev-blog/ui";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

import { SLIDE_DISTANCE_PX } from "../constants/image-lightbox";
import type { LightboxImage } from "../context/lightbox-context";
import { LightboxControl } from "./lightbox-control";

type ImageLightboxProps = {
	open: boolean;
	images: ReadonlyArray<LightboxImage>;
	index: number;
	onNext: () => void;
	onPrev: () => void;
	onClose: () => void;
};

export function ImageLightbox({ open, images, index, onNext, onPrev, onClose }: ImageLightboxProps) {
	const current = images[index];
	const hasMultiple = images.length > 1;
	const [direction, setDirection] = useState(0);

	useEffect(() => {
		if (!open || !hasMultiple) {
			return;
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "ArrowRight") {
				setDirection(1);
				onNext();
			} else if (event.key === "ArrowLeft") {
				setDirection(-1);
				onPrev();
			}
		};

		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [open, hasMultiple, onNext, onPrev]);

	const handleNext = () => {
		setDirection(1);
		onNext();
	};

	const handlePrev = () => {
		setDirection(-1);
		onPrev();
	};

	if (!current) {
		return null;
	}

	const slideStyle = {
		"--slide-from": `${direction * SLIDE_DISTANCE_PX}px`
	} as CSSProperties;

	return (
		<Dialog open={open} onClose={onClose} data-lightbox="" panelClassName="flex items-center justify-center">
			<DialogTitle className="sr-only">이미지 확대</DialogTitle>
			<p className="sr-only">{current.alt}</p>

			<div key={index} data-lightbox-slide="" style={slideStyle} className="flex items-center justify-center">
				<Image
					src={current.src}
					alt={current.alt}
					width={0}
					height={0}
					sizes="100vw"
					unoptimized
					className="h-auto max-h-lightbox w-auto max-w-lightbox"
				/>
			</div>

			{hasMultiple && (
				<>
					<LightboxControl onClick={handlePrev} aria-label="이전 이미지" className="top-1/2 left-6 -translate-y-1/2">
						<ChevronLeft className="size-6" aria-hidden />
					</LightboxControl>
					<LightboxControl onClick={handleNext} aria-label="다음 이미지" className="top-1/2 right-6 -translate-y-1/2">
						<ChevronRight className="size-6" aria-hidden />
					</LightboxControl>
				</>
			)}

			<LightboxControl onClick={onClose} aria-label="이미지 확대 닫기" className="top-6 right-6">
				<X className="size-5" aria-hidden />
			</LightboxControl>
		</Dialog>
	);
}
