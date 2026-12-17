import type { PropsWithChildren } from "react";

type PropertyListProps = PropsWithChildren;

export function PropertyList({ children }: PropertyListProps) {
	return <dl className="flex flex-col pt-3.5">{children}</dl>;
}
