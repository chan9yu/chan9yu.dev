export interface BlogPost {
	title: string;
	date: string;
	href: string;
}

export const posts: readonly BlogPost[] = [
	{ title: "AI를 오너십 있게 쓴다는 것", date: "2026.10.23", href: "/posts/ai-ownership" },
	{
		title: "재생 엔진을 갈아 끼울 수 있는 HLS Player 모듈 설계하기",
		date: "2026.09.08",
		href: "/posts/hls-player-adapter"
	},
	{ title: "요즘 에이전트 하네스에 대한 고민", date: "2026.04.08", href: "/posts/harness-engineering-thoughts" },
	{
		title: "강결합된 React 앱을 독립적인 SDK로 분리하기",
		date: "2025.12.03",
		href: "/posts/separating-react-app-to-sdk"
	}
];

export const allPostsLink = { label: "chan9yu.dev에서 모두 보기", href: "/posts" } as const;
