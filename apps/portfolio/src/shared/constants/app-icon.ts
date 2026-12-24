import { Mail, Shapes, Terminal, TextAlignStart, UserRound } from "lucide-react";

import blogFavicon from "../assets/images/blog-favicon.png";
import githubMark from "../assets/images/github-mark.png";
import linkedinMark from "../assets/images/linkedin-mark.png";
import fileDoc from "../assets/svgs/file-doc.svg";
import filePdf from "../assets/svgs/file-pdf.svg";
import folderRemoteView from "../assets/svgs/folder-remote-view.svg";
import folderRemoteVs from "../assets/svgs/folder-remotevs.svg";
import folderRsupport from "../assets/svgs/folder-rsupport.svg";
import type { AppIconName } from "../types/app";
import type { IconArt } from "../types/icon";

export const ICON_ART: Record<AppIconName, IconArt> = {
	"folder-rsupport": {
		kind: "picture",
		src: folderRsupport
	},
	"folder-remotevs": {
		kind: "picture",
		src: folderRemoteVs
	},
	"folder-remote-view": {
		kind: "picture",
		src: folderRemoteView
	},
	doc: {
		kind: "picture",
		src: fileDoc
	},
	pdf: {
		kind: "picture",
		src: filePdf
	},
	"side-projects": {
		kind: "glyph",
		Glyph: Shapes,
		tile: "bg-app-side-projects"
	},
	posts: {
		kind: "glyph",
		Glyph: TextAlignStart,
		tile: "bg-app-posts"
	},
	about: {
		kind: "glyph",
		Glyph: UserRound,
		tile: "bg-app-about"
	},
	terminal: {
		kind: "glyph",
		Glyph: Terminal,
		tile: "bg-app-terminal"
	},
	mail: {
		kind: "glyph",
		Glyph: Mail,
		tile: "bg-app-mail"
	},
	github: {
		kind: "mark",
		src: githubMark,
		tile: "bg-app-github"
	},
	linkedin: {
		kind: "cover",
		src: linkedinMark
	},
	blog: {
		kind: "cover",
		src: blogFavicon
	}
};
