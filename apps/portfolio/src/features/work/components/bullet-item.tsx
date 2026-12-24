import type { PropsWithChildren } from "react";

type BulletItemProps = PropsWithChildren;

export function BulletItem({ children }: BulletItemProps) {
	return (
		<li className="flex gap-2">
			<span aria-hidden className="flex h-7 w-5 shrink-0 items-center justify-center">
				<span className="size-1.25 rounded-full bg-text-primary" />
			</span>
			<span className="min-w-0 flex-1">{children}</span>
		</li>
	);
}
