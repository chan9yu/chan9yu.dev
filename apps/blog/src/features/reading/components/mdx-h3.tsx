import type { ComponentProps } from "react";

import { MdxHeading } from "./mdx-heading";

type MdxH3Props = ComponentProps<"h3">;

export function MdxH3(props: MdxH3Props) {
	return <MdxHeading level={4} {...props} />;
}
