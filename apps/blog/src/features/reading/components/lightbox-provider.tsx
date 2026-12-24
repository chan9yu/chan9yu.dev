"use client";

import type { PropsWithChildren } from "react";
import { useState } from "react";

import { INITIAL_STATE, LazyImageLightbox } from "../constants/lightbox";
import type { LightboxImage } from "../context/lightbox-context";
import { LightboxContext } from "../context/lightbox-context";
import type { LightboxState } from "../types/lightbox";

type LightboxProviderProps = PropsWithChildren;

export function LightboxProvider({ children }: LightboxProviderProps) {
	const [state, setState] = useState<LightboxState>(INITIAL_STATE);

	const openMany = (images: ReadonlyArray<LightboxImage>, startIndex = 0) => {
		if (images.length === 0) return;

		const boundedIndex = Math.max(0, Math.min(startIndex, images.length - 1));
		setState({ images, index: boundedIndex, open: true });
	};

	const handleClose = () => {
		setState((prev) => ({ ...prev, open: false }));
	};

	const handleNext = () => {
		setState((prev) => {
			if (prev.images.length === 0) return prev;
			return { ...prev, index: (prev.index + 1) % prev.images.length };
		});
	};

	const handlePrev = () => {
		setState((prev) => {
			if (prev.images.length === 0) return prev;
			return { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length };
		});
	};

	const hasOpened = state.images.length > 0;

	return (
		<LightboxContext value={{ openMany }}>
			{children}
			{hasOpened && (
				<LazyImageLightbox
					open={state.open}
					images={state.images}
					index={state.index}
					onNext={handleNext}
					onPrev={handlePrev}
					onClose={handleClose}
				/>
			)}
		</LightboxContext>
	);
}
