import type { Metadata } from "next";

import { AboutProfile } from "@/features/about/components/about-profile";
import { getAboutContent } from "@/features/about/server/get-about-content";
import { CustomMdx } from "@/features/reading/components/custom-mdx";
import { Container } from "@/shared/components/container";
import { getSiteUrl, SITE_METADATA, SITE_SOCIALS } from "@/shared/config/site";
import { buildMetadata } from "@/shared/seo/build-metadata";
import { buildProfilePageJsonLd } from "@/shared/seo/json-ld";
import { JsonLdScript } from "@/shared/seo/json-ld-script";

export const metadata: Metadata = buildMetadata({
	title: "프론트엔드 개발자 여찬규 소개",
	description:
		"프론트엔드 개발자 여찬규입니다. React와 TypeScript로 웹 앱을 만들고 WebRTC와 WebSocket으로 실시간 통신을 구현합니다. 관심 분야와 연락처를 소개합니다.",
	path: "/about"
});

const PROFILE_PAGE_JSON_LD = buildProfilePageJsonLd({
	siteUrl: getSiteUrl(),
	name: SITE_METADATA.author,
	alternateName: SITE_METADATA.name,
	image: SITE_METADATA.avatar,
	sameAs: SITE_SOCIALS.filter((social) => !social.href.startsWith("mailto:")).map((social) => social.href)
});

export default function AboutPage() {
	return (
		<>
			<JsonLdScript id="profile-page-json-ld" data={PROFILE_PAGE_JSON_LD} />
			<Container>
				<div className="pt-10 w420:pt-16 short:pt-6">
					<AboutProfile>
						<CustomMdx source={getAboutContent()} />
					</AboutProfile>
				</div>
			</Container>
		</>
	);
}
