import type { ReactNode } from "react";

type HighlightedTextProps = { source: string; indices: ReadonlyArray<readonly [number, number]> };

export function HighlightedText({ source, indices }: HighlightedTextProps) {
	if (indices.length === 0) return source;

	const sorted = [...indices].sort((a, b) => a[0] - b[0]);
	const chunks: ReactNode[] = [];
	let cursor = 0;

	sorted.forEach(([start, end]) => {
		const sliceEnd = end + 1;
		if (sliceEnd <= cursor) return;

		const effectiveStart = Math.max(start, cursor);
		if (effectiveStart > cursor) {
			chunks.push(source.slice(cursor, effectiveStart));
		}

		chunks.push(
			<mark key={effectiveStart} className="rounded-6 bg-accent-subtle px-0.5 text-text-primary">
				{source.slice(effectiveStart, sliceEnd)}
			</mark>
		);

		cursor = sliceEnd;
	});

	if (cursor < source.length) {
		chunks.push(source.slice(cursor));
	}

	return chunks;
}
