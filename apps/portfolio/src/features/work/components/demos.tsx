import { cn } from "@chan9yu/ui";
import { Pause, Play } from "lucide-react";
import { use, useRef, useState } from "react";

import { useMotionAllowed } from "../../../shared/hooks/use-motion-allowed";
import { usePresentation } from "../../../shared/hooks/use-presentation";
import { DocumentMediaContext } from "../../../shared/lib/document-media";
import type { Demo } from "../types/demo";

type DemosProps = {
	demos: readonly Demo[];
};

export function Demos({ demos }: DemosProps) {
	const media = use(DocumentMediaContext);
	const isMotionAllowed = useMotionAllowed();
	const isScreen = usePresentation() === "screen";
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [isPlaying, setIsPlaying] = useState(false);
	const video = useRef<HTMLVideoElement>(null);

	const selected = demos[selectedIndex];
	if (selected === undefined) {
		return null;
	}

	const hasScenes = demos.length > 1;

	const handleSelect = (index: number) => () => {
		if (index !== selectedIndex) {
			setSelectedIndex(index);
			setIsPlaying(false);
		}
	};

	const handlePlay = () => {
		setIsPlaying(true);
	};

	const handlePause = () => {
		setIsPlaying(false);
	};

	const handleToggle = () => {
		if (isPlaying) {
			video.current?.pause();
		} else {
			void video.current?.play();
		}
	};

	return (
		<>
			<figure className="flex flex-wrap items-center gap-3 print:hidden">
				<video
					key={selected.video}
					ref={video}
					controls={isScreen}
					muted
					loop
					playsInline
					autoPlay={isMotionAllowed}
					preload={isMotionAllowed ? "auto" : "none"}
					src={media ? media.video(selected.video) : selected.video}
					poster={media ? media.image(selected.poster) : selected.poster}
					aria-label={`${selected.title} 시연 영상`}
					onPlay={handlePlay}
					onPause={handlePause}
					className="aspect-video w-full rounded-16 focus-visible:control-focus"
				/>
				{hasScenes && (
					<div role="group" aria-label="시연 장면" className="flex flex-1 flex-wrap gap-1.5">
						{demos.map(({ title }, index) => (
							<button
								key={title}
								type="button"
								aria-pressed={index === selectedIndex}
								onClick={handleSelect(index)}
								className={cn(
									"min-h-8 cursor-pointer rounded-full px-3 text-label-md focus-visible:control-focus",
									index === selectedIndex ? "bg-text-primary text-bg-default" : "bg-bg-subtle text-text-secondary"
								)}
							>
								{title}
							</button>
						))}
					</div>
				)}
				{!isScreen && (
					<button
						type="button"
						aria-label={isPlaying ? "영상 일시정지" : "영상 재생"}
						onClick={handleToggle}
						className={cn(
							"grid size-8 cursor-pointer place-items-center rounded-full bg-bg-subtle text-text-primary focus-visible:control-focus",
							!hasScenes && "order-last"
						)}
					>
						{isPlaying ? <Pause aria-hidden size={16} /> : <Play aria-hidden size={16} />}
					</button>
				)}
				<figcaption className={cn("text-caption-md text-text-secondary", hasScenes ? "w-full" : "flex-1")}>
					{selected.caption}
				</figcaption>
			</figure>
			<ul className="hidden grid-cols-2 gap-3 print:grid">
				{demos.map(({ title, poster, caption }) => (
					<li key={title} className="break-inside-avoid">
						<img src={media ? media.image(poster) : poster} alt="" className="w-full rounded-12" />
						<p className="pt-1.5 text-caption-md text-text-secondary">{caption}</p>
					</li>
				))}
			</ul>
		</>
	);
}
