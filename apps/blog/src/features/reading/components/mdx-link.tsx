import NextLink from "next/link";
import type { ComponentProps } from "react";

import { resolveInternalHref } from "../utils/resolve-internal-href";

type MdxLinkProps = ComponentProps<"a">;

export function MdxLink({ href, children, ...rest }: MdxLinkProps) {
	if (!href) {
		return <span {...rest}>{children}</span>;
	}

	const internalHref = resolveInternalHref(href);

	if (internalHref === null) {
		return (
			<a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
				{children}
				<span className="sr-only"> (새 창에서 열림)</span>
			</a>
		);
	}

	return (
		<NextLink href={internalHref} {...rest}>
			{children}
		</NextLink>
	);
}
