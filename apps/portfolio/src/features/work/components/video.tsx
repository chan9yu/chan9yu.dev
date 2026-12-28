import { use } from "react";

import { DocumentMediaContext } from "../../../shared/lib/document-media";

type VideoProps = {
	src: string;
	poster: string;
	caption: string;
};

export function Video({ src, poster, caption }: VideoProps) {
	const media = use(DocumentMediaContext);
	if (!media) {
		throw new Error("Video는 프로젝트 본문에서만 쓴다");
	}

	const posterUrl = media.image(poster);
	return (
		<figure className="flex flex-col gap-2">
			<video
				controls
				muted
				playsInline
				preload="none"
				src={media.video(src)}
				poster={posterUrl}
				aria-label={caption}
				className="max-h-120 w-full rounded-12 focus-visible:control-focus print:hidden"
			/>
			<img src={posterUrl} alt="" className="hidden max-h-120 w-full object-contain print:block" />
			<figcaption className="text-caption-md text-text-secondary">{caption}</figcaption>
		</figure>
	);
}
