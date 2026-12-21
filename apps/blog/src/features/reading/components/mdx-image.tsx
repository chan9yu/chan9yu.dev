"use client";

import { cn } from "@dev-blog/ui";
import { type ComponentProps, type MouseEvent, useId } from "react";

import { type LightboxImage } from "../context/lightbox-context";
import { useLightbox } from "../hooks/use-lightbox";

type MdxImageProps = ComponentProps<"img"> & {
	alt: string;
	caption?: string;
};

export function MdxImage({ alt, caption, className, src, ...rest }: MdxImageProps) {
	const { openMany } = useLightbox();
	const captionId = useId();
	const imageSrc = typeof src === "string" ? src : undefined;

	const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
		if (!imageSrc) {
			return;
		}

		const article = event.currentTarget.closest("article");
		const root: ParentNode = article ?? document;
		const imgs = Array.from(root.querySelectorAll<HTMLImageElement>("figure img"));

		const images: LightboxImage[] = imgs
			.map((img) => ({ src: img.currentSrc || img.src, alt: img.alt }))
			.filter((image) => Boolean(image.src));

		if (images.length === 0) {
			return;
		}

		const triggerImg = event.currentTarget.querySelector<HTMLImageElement>("img");
		const triggerIndex = triggerImg ? imgs.indexOf(triggerImg) : -1;
		const startIndex = triggerIndex >= 0 ? triggerIndex : 0;

		openMany(images, startIndex);
	};

	return (
		<figure className="my-6">
			<button
				type="button"
				onClick={handleOpen}
				aria-label={`${alt} 확대 보기`}
				aria-describedby={caption ? captionId : undefined}
				className="mx-auto block w-fit cursor-zoom-in rounded-12 border-0 bg-transparent p-0"
			>
				<img
					alt={alt}
					loading="lazy"
					decoding="async"
					src={imageSrc}
					className={cn("block h-auto max-h-mdx-image w-auto max-w-full rounded-12", className)}
					{...rest}
				/>
			</button>
			{caption && (
				<figcaption id={captionId} className="mt-2 text-center text-caption-md text-text-secondary italic">
					{caption}
				</figcaption>
			)}
		</figure>
	);
}
