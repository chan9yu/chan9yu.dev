import { Tag } from "@dev-blog/ui";
import Link from "next/link";

import { formatLocalizedSlug } from "@/shared/lib/format/format-localized-slug";

type TagChipProps = {
	tag: string;
	slug?: string;
	count?: number;
	isActive?: boolean;
	href?: string | null;
};

export function TagChip({ tag, slug, count, isActive = false, href }: TagChipProps) {
	const display = formatLocalizedSlug(tag);
	const tone = isActive ? "accent" : "gray";
	const label = (
		<>
			<span className="truncate">
				<span aria-hidden>#</span>
				{display}
			</span>
			{count !== undefined && <span className="shrink-0 tabular-nums">{count}</span>}
		</>
	);

	if (href === null) {
		return <Tag tone={tone}>{label}</Tag>;
	}

	return (
		<Tag
			as={Link}
			tone={tone}
			href={href ?? `/tags/${encodeURIComponent(slug ?? tag)}`}
			aria-label={count !== undefined ? `${display} 태그, ${count}개 글` : `${display} 태그`}
		>
			{label}
		</Tag>
	);
}
