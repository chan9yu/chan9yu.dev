import { describe, expect, it } from "vitest";

import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd, buildProfilePageJsonLd, buildWebSiteJsonLd } from "./json-ld";

const BASE = "https://chan9yu.dev";

describe("buildWebSiteJsonLd", () => {
	it("WebSite + Person author를 절대 URL로 직렬화한다", () => {
		const ld = buildWebSiteJsonLd({
			siteUrl: BASE,
			siteName: "chan9yu",
			description: "개발 블로그",
			authorName: "chan9yu"
		});

		expect(ld["@context"]).toBe("https://schema.org");
		expect(ld["@type"]).toBe("WebSite");
		expect(ld.url).toBe("https://chan9yu.dev");
		expect(ld.name).toBe("chan9yu");
		expect(ld.description).toBe("개발 블로그");
		expect(ld.author).toEqual({
			"@type": "Person",
			"@id": `${BASE}/about#person`,
			name: "chan9yu",
			url: `${BASE}/about`
		});
	});

	it("alternateName은 siteName과 다를 때만 낸다 (구글이 고를 대안 이름)", () => {
		const common = { siteUrl: BASE, description: "개발 블로그", authorName: "chan9yu" };

		const withAlternate = buildWebSiteJsonLd({ ...common, siteName: "chan9yu 기술블로그", alternateName: "chan9yu" });
		expect(withAlternate.alternateName).toBe("chan9yu");

		const sameName = buildWebSiteJsonLd({ ...common, siteName: "chan9yu", alternateName: "chan9yu" });
		expect(sameName).not.toHaveProperty("alternateName");

		const noAlternate = buildWebSiteJsonLd({ ...common, siteName: "chan9yu 기술블로그" });
		expect(noAlternate).not.toHaveProperty("alternateName");
	});
});

describe("buildBlogPostingJsonLd", () => {
	it("필수 필드와 절대 URL, inLanguage를 채운다", () => {
		const ld = buildBlogPostingJsonLd({
			siteUrl: BASE,
			authorName: "chan9yu",
			slug: "react-19-use",
			title: "React 19 use 훅",
			description: "use() 동작 원리",
			date: "2026-04-13",
			tags: ["react", "react-19"],
			image: "/posts/react-19-use/images/thumbnail.png"
		});

		expect(ld["@type"]).toBe("BlogPosting");
		expect(ld.headline).toBe("React 19 use 훅");
		expect(ld.description).toBe("use() 동작 원리");
		expect(ld.datePublished).toBe("2026-04-13");
		expect(ld.url).toBe("https://chan9yu.dev/posts/react-19-use");
		expect(ld.mainEntityOfPage).toEqual({
			"@type": "WebPage",
			"@id": "https://chan9yu.dev/posts/react-19-use"
		});
		expect(ld.keywords).toBe("react, react-19");
		expect(ld.inLanguage).toBe("ko-KR");
	});

	it("대표 이미지는 글의 썸네일을 쓰고 썸네일이 없을 때만 공유 이미지를 만든다", () => {
		const withThumbnail = buildBlogPostingJsonLd({
			siteUrl: BASE,
			authorName: "chan9yu",
			slug: "react-19-use",
			title: "React 19 use 훅",
			description: "d",
			date: "2026-04-13",
			tags: [],
			image: "/posts/react-19-use/images/thumbnail.png"
		});
		const withoutThumbnail = buildBlogPostingJsonLd({
			siteUrl: BASE,
			authorName: "chan9yu",
			slug: "x",
			title: "테스트",
			description: "...",
			date: "2026-04-13",
			tags: []
		});

		expect(withThumbnail.image).toEqual(["https://chan9yu.dev/posts/react-19-use/images/thumbnail.png"]);
		expect(withoutThumbnail.image).toEqual([`${BASE}/og?title=${encodeURIComponent("테스트")}`]);
	});

	it("수정일을 기록한 글에만 dateModified를 넣는다", () => {
		const modified = buildBlogPostingJsonLd({
			siteUrl: BASE,
			authorName: "chan9yu",
			slug: "x",
			title: "t",
			description: "d",
			date: "2026-04-13",
			modified: "2026-04-15",
			tags: []
		});
		const unmodified = buildBlogPostingJsonLd({
			siteUrl: BASE,
			authorName: "chan9yu",
			slug: "x",
			title: "t",
			description: "d",
			date: "2026-04-13",
			tags: []
		});

		expect(modified.dateModified).toBe("2026-04-15");
		expect(unmodified).not.toHaveProperty("dateModified");
	});
});

describe("buildBreadcrumbJsonLd", () => {
	it("3-tier breadcrumb을 ListItem 배열로 직렬화한다", () => {
		const ld = buildBreadcrumbJsonLd({
			siteUrl: BASE,
			items: [
				{ name: "홈", path: "/" },
				{ name: "포스트", path: "/posts" },
				{ name: "React 19 use 훅", path: "/posts/react-19-use" }
			]
		});

		expect(ld["@type"]).toBe("BreadcrumbList");
		expect(ld.itemListElement).toHaveLength(3);
		expect(ld.itemListElement[0]).toEqual({
			"@type": "ListItem",
			position: 1,
			name: "홈",
			item: "https://chan9yu.dev/"
		});
		const last = ld.itemListElement[2];
		expect(last?.position).toBe(3);
		expect(last?.item).toBe("https://chan9yu.dev/posts/react-19-use");
	});
});

describe("저자 소개와 글의 연결", () => {
	const profile = buildProfilePageJsonLd({
		siteUrl: BASE,
		name: "여찬규",
		alternateName: "chan9yu",
		sameAs: ["https://github.com/chan9yu"],
		image: "https://example.com/avatar.png"
	});

	it("소개 페이지에서 저자 이름과 활동명, 공개 프로필을 함께 제공한다", () => {
		expect(profile["@type"]).toBe("ProfilePage");
		expect(profile.url).toBe(`${BASE}/about`);
		expect(profile.mainEntity).toMatchObject({
			"@type": "Person",
			name: "여찬규",
			alternateName: "chan9yu",
			sameAs: ["https://github.com/chan9yu"],
			image: "https://example.com/avatar.png"
		});
	});

	it("글의 저자가 소개 페이지의 같은 사람을 가리킨다", () => {
		const post = buildBlogPostingJsonLd({
			siteUrl: BASE,
			authorName: "여찬규",
			slug: "x",
			title: "제목",
			description: "설명",
			date: "2026-04-13",
			tags: []
		});
		expect(profile.mainEntity["@id"]).toBe(`${BASE}/about#person`);
		expect(post.author["@id"]).toBe(profile.mainEntity["@id"]);
		expect(post.author.url).toBe(profile.url);
	});
});
