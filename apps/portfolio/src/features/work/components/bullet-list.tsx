import type { PropsWithChildren } from "react";

type BulletListProps = PropsWithChildren;

export function BulletList({ children }: BulletListProps) {
	return <ul className="flex flex-col gap-2.5">{children}</ul>;
}
