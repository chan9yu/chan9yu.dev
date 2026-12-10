import type { ComponentProps } from "react";

import { MdxHeading } from "./mdx-heading";

type MdxH1Props = ComponentProps<"h1">;

export function MdxH1(props: MdxH1Props) {
	return <MdxHeading level={2} {...props} />;
}
