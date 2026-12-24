import { cn } from "@dev-blog/ui";
import { Link } from "lucide-react";
import type { ComponentProps } from "react";
import { createElement } from "react";

type MdxHeadingProps = ComponentProps<"h2"> & {
	level: 2 | 3 | 4;
};

export function MdxHeading({ level, id, children, className, ...rest }: MdxHeadingProps) {
	return createElement(
		`h${level}`,
		{
			id,
			tabIndex: -1,
			className: cn("group relative", className),
			...rest
		},
		id ? (
			<a
				key="anchor"
				href={`#${id}`}
				aria-label={`${typeof children === "string" ? children : id.replace(/-/g, " ")} 앵커 링크`}
				className={cn(
					"absolute top-1/2 -left-6 -translate-y-1/2 text-text-tertiary",
					"opacity-0 transition-opacity group-hover:opacity-100 hover:text-accent-default",
					"focus-visible:text-accent-default focus-visible:opacity-100 focus-visible:outline-hidden pointer-coarse:hidden"
				)}
			>
				<Link className="size-4" aria-hidden />
			</a>
		) : null,
		children
	);
}
