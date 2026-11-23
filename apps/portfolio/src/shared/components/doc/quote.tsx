import type { ReactNode } from "react";

type QuoteProps = {
	children: ReactNode;
};

export function Quote({ children }: QuoteProps) {
	return (
		<blockquote className="border-text-primary text-body-md text-text-primary border-l-3 py-0.5 pl-4.5">
			{children}
		</blockquote>
	);
}
