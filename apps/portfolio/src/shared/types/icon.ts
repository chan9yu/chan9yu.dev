import type { LucideIcon } from "lucide-react";

type PictureArt = {
	kind: "picture";
	src: string;
};

type GlyphArt = {
	kind: "glyph";
	Glyph: LucideIcon;
	tile: string;
};

type MarkArt = {
	kind: "mark";
	src: string;
	tile: string;
};

type CoverArt = {
	kind: "cover";
	src: string;
};

export type IconArt = PictureArt | GlyphArt | MarkArt | CoverArt;

export type AppIconSize = 40 | 48 | 56 | 60 | 64;
