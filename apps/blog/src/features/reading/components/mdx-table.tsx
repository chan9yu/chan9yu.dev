import { cn } from "@dev-blog/ui";
import type { ComponentProps } from "react";

type MdxTableProps = ComponentProps<"table">;

export function MdxTable({ className, ...rest }: MdxTableProps) {
	return (
		<div className="my-6 overflow-x-auto rounded-12 border border-border-subtle">
			<table className={cn("min-w-full text-left text-small-md", className)} {...rest} />
		</div>
	);
}
