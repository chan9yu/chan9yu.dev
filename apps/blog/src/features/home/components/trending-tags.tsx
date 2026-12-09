import { TagChip } from "@/shared/components/tag-chip";
import type { TagCount } from "@/shared/types/tag";

type TrendingTagsProps = {
	tags: TagCount[];
};

export function TrendingTags({ tags }: TrendingTagsProps) {
	if (tags.length === 0) {
		return <p className="text-small-md text-text-secondary">아직 태그가 없습니다.</p>;
	}

	return (
		<ul className="flex flex-wrap gap-1.5">
			{tags.map(({ tag, slug, count }) => (
				<li key={slug}>
					<TagChip tag={tag} slug={slug} count={count} />
				</li>
			))}
		</ul>
	);
}
