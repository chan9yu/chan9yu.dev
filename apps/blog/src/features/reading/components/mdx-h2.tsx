import type { ComponentProps } from "react";

import { MdxHeading } from "./mdx-heading";

type MdxH2Props = ComponentProps<"h2">;

export function MdxH2(props: MdxH2Props) {
	return <MdxHeading level={3} {...props} />;
}
