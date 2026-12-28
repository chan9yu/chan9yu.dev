import { createContext } from "react";

export const DocumentMediaContext = createContext<ReturnType<typeof documentMedia> | null>(null);

const media = import.meta.glob<string>(
	[
		"@contents/portfolio/{projects,side-projects,products}/*/images/*.{webp,png,jpg,svg}",
		"@contents/portfolio/{projects,side-projects,products}/*/videos/*.mp4",
		"!@contents/portfolio/*/@*/**"
	],
	{
		eager: true,
		import: "default",
		query: "?url&no-inline"
	}
);

const urls = new Map(Object.entries(media).map(([path, url]) => [path.replace(/^.*?contents\/portfolio\//, ""), url]));

export function documentMedia(folder: string) {
	function resolve(path: string, kind: "images" | "videos") {
		const key = `${folder}/${path}`;
		const url = urls.get(key);
		if (!path.startsWith(`${kind}/`) || url === undefined) {
			throw new Error(`contents/portfolio/${key} 파일을 ${kind}에서 찾을 수 없다`);
		}

		return url;
	}

	return {
		image: (path: string) => resolve(path, "images"),
		video: (path: string) => resolve(path, "videos")
	};
}
