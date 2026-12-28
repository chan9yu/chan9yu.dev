import { cn, Dialog, DialogTitle, tv, useColorScheme } from "@chan9yu/ui";
import { X } from "lucide-react";
import type { SyntheticEvent } from "react";
import { use, useState } from "react";

import { DocumentMediaContext } from "../../lib/document-media";

const figure = tv({
	base: "mx-auto flex w-full flex-col gap-2",
	variants: {
		width: {
			full: "max-w-full",
			narrow: "max-w-md",
			phone: "max-w-56"
		}
	}
});

type FigureProps = {
	src: string;
	srcDark?: string;
	alt: string;
	caption?: string;
	width?: "full" | "narrow" | "phone";
};

export function Figure({ src, srcDark, alt, caption, width = "full" }: FigureProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [isLandscape, setIsLandscape] = useState(false);
	const { colorScheme } = useColorScheme();
	const media = use(DocumentMediaContext);

	const light = media ? media.image(src) : src;
	const dark = media && srcDark !== undefined ? media.image(srcDark) : srcDark;
	const image = colorScheme === "dark" && dark ? dark : light;

	const title = alt || caption;

	const handleImageLoad = (event: SyntheticEvent<HTMLImageElement>) => {
		const { naturalWidth, naturalHeight } = event.currentTarget;
		setIsLandscape(naturalWidth > naturalHeight);
	};

	const handleOpen = () => {
		setIsOpen(true);
	};

	const handleClose = () => {
		setIsOpen(false);
	};

	return (
		<figure className={figure({ width })}>
			<button
				type="button"
				aria-label={`${title} 크게 보기`}
				onClick={handleOpen}
				className="w-full cursor-zoom-in rounded-12 focus-visible:control-focus"
			>
				<img onLoad={handleImageLoad} src={image} alt={alt} loading="lazy" className="w-full rounded-12" />
			</button>
			{caption && (
				<figcaption aria-hidden={caption === title} className="text-caption-md text-text-secondary">
					{caption}
				</figcaption>
			)}
			<Dialog
				open={isOpen}
				onClose={handleClose}
				className="max-sm:p-0!"
				panelClassName="flex max-w-full flex-col bg-bg-default text-text-primary max-sm:size-full max-sm:pt-safe-area max-sm:pb-safe-area sm:rounded-16 sm:p-3"
			>
				<DialogTitle className="sr-only">{title}</DialogTitle>
				<form method="dialog" className="flex shrink-0 justify-end p-3 sm:p-0 sm:pb-2">
					<button
						type="submit"
						aria-label="그림 닫기"
						className="grid size-8 cursor-pointer place-items-center rounded-full bg-bg-subtle focus-visible:control-focus"
					>
						<X aria-hidden size={18} />
					</button>
				</form>
				<div
					tabIndex={0}
					className="min-h-0 overflow-auto overscroll-contain focus-visible:control-focus max-sm:flex-1"
				>
					<img
						src={image}
						alt=""
						loading="lazy"
						className={cn("sm:max-h-zoom-image sm:rounded-12", isLandscape ? "max-sm:max-w-240" : "max-sm:w-full")}
					/>
				</div>
			</Dialog>
		</figure>
	);
}
