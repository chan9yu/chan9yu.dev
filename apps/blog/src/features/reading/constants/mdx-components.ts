import { Callout } from "../components/callout";
import { ImageRow } from "../components/image-row";
import { MdxH1 } from "../components/mdx-h1";
import { MdxH2 } from "../components/mdx-h2";
import { MdxH3 } from "../components/mdx-h3";
import { MdxImage } from "../components/mdx-image";
import { MdxLink } from "../components/mdx-link";
import { MdxParagraph } from "../components/mdx-paragraph";
import { MdxPre } from "../components/mdx-pre";
import { MdxTable } from "../components/mdx-table";

export const MDX_COMPONENTS = {
	h1: MdxH1,
	h2: MdxH2,
	h3: MdxH3,
	p: MdxParagraph,
	pre: MdxPre,
	img: MdxImage,
	a: MdxLink,
	table: MdxTable,
	Callout,
	Figure: MdxImage,
	ImageRow
} as const;
