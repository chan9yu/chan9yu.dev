const DESCRIPTION_MAX_LENGTH = 160;

export function buildTagDescription(tag: string, count: number, latestTitle: string) {
	const description =
		count === 1
			? `${tag} 태그로 쓴 글은 “${latestTitle}”입니다.`
			: `“${latestTitle}” 등 ${tag} 관련 글 ${count}편을 최신순으로 모았습니다.`;
	const tagDescription =
		description.length <= DESCRIPTION_MAX_LENGTH ? description : `${tag} 관련 글 ${count}편입니다.`;

	return tagDescription;
}
