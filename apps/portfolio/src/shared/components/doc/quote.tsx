import type { ReactNode } from "react";

type QuoteProps = {
	children: ReactNode;
};

export function Quote({ children }: QuoteProps) {
	return (
		<blockquote className="border-l-3 border-text-primary py-0.5 pl-4.5 text-body-md text-text-primary">
			{children}
		</blockquote>
	);
}
