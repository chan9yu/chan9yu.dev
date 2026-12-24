import { Children, type ComponentProps, isValidElement } from "react";

import { MdxImage } from "./mdx-image";

type MdxParagraphProps = ComponentProps<"p">;

export function MdxParagraph({ children, ...props }: MdxParagraphProps) {
	const hasBlockChild = Children.toArray(children).some((child) => isValidElement(child) && child.type === MdxImage);

	if (hasBlockChild) {
		return <>{children}</>;
	}

	return <p {...props}>{children}</p>;
}
