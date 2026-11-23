import { cn } from "@dev-blog/ui";
import type { LucideIcon } from "lucide-react";
import { Mail, Shapes, Terminal, TextAlignStart, UserRound } from "lucide-react";

import blogFavicon from "../../assets/images/blog-favicon.png";
import githubMark from "../../assets/images/github-mark.png";
import linkedinMark from "../../assets/images/linkedin-mark.png";
import fileDoc from "../../assets/svgs/file-doc.svg";
import filePdf from "../../assets/svgs/file-pdf.svg";
import folderRemoteView from "../../assets/svgs/folder-remote-view.svg";
import folderRemoteVs from "../../assets/svgs/folder-remotevs.svg";
import folderRsupport from "../../assets/svgs/folder-rsupport.svg";
import type { AppIconName } from "../../types/app";

export type AppIconSize = 40 | 48 | 56 | 60 | 64;

type IconArt =
	| { kind: "picture"; src: string }
	| { kind: "glyph"; Glyph: LucideIcon; tile: string }
	| { kind: "mark"; src: string; tile: string }
	| { kind: "cover"; src: string };

const ICON_SIZE_CLASSES: Record<AppIconSize, string> = {
	40: "size-10",
	48: "size-12",
	56: "size-14",
	60: "size-15",
	64: "size-16"
};

const ICON_ART: Record<AppIconName, IconArt> = {
	"folder-rsupport": { kind: "picture", src: folderRsupport },
	"folder-remotevs": { kind: "picture", src: folderRemoteVs },
	"folder-remote-view": { kind: "picture", src: folderRemoteView },
	doc: { kind: "picture", src: fileDoc },
	pdf: { kind: "picture", src: filePdf },
	"side-projects": { kind: "glyph", Glyph: Shapes, tile: "bg-app-side-projects" },
	posts: { kind: "glyph", Glyph: TextAlignStart, tile: "bg-app-posts" },
	about: { kind: "glyph", Glyph: UserRound, tile: "bg-app-about" },
	terminal: { kind: "glyph", Glyph: Terminal, tile: "bg-app-terminal" },
	mail: { kind: "glyph", Glyph: Mail, tile: "bg-app-mail" },
	github: { kind: "mark", src: githubMark, tile: "bg-app-github" },
	linkedin: { kind: "cover", src: linkedinMark },
	blog: { kind: "cover", src: blogFavicon }
};

type IconArtworkProps = {
	art: IconArt;
};

function IconArtwork({ art }: IconArtworkProps) {
	switch (art.kind) {
		case "picture":
			return <img src={art.src} alt="" className="size-full" />;
		case "glyph":
			return (
				<span className={cn("rounded-app-tile grid size-7/8 place-items-center", art.tile)}>
					<art.Glyph className="size-4/7 text-white" strokeWidth={2.5} />
				</span>
			);
		case "mark":
			return (
				<span className={cn("rounded-app-tile grid size-7/8 place-items-center", art.tile)}>
					<img src={art.src} alt="" className="size-9/14" />
				</span>
			);
		case "cover":
			return <img src={art.src} alt="" className="rounded-app-tile size-7/8 object-cover" />;
	}
}

type AppIconProps = {
	name: AppIconName;
	size: AppIconSize;
};

export function AppIcon({ name, size }: AppIconProps) {
	return (
		<span aria-hidden className={cn("drop-shadow-app-icon grid shrink-0 place-items-center", ICON_SIZE_CLASSES[size])}>
			<IconArtwork art={ICON_ART[name]} />
		</span>
	);
}
