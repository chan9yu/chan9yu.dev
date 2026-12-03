import type { Metadata } from "next";

import { Container } from "@/shared/components/container";
import { getSiteUrl, siteMetadata, siteSocials } from "@/shared/config/site";
import { buildMetadata } from "@/shared/seo/build-metadata";
import { buildProfilePageJsonLd } from "@/shared/seo/json-ld";
import { JsonLdScript } from "@/shared/seo/json-ld-script";

import { AboutProfile } from "./about-profile";

export const metadata: Metadata = buildMetadata({
	title: "프론트엔드 개발자 여찬규 소개",
	description:
		"프론트엔드 개발자 여찬규입니다. React와 TypeScript로 웹 앱을 만들고 WebRTC와 WebSocket으로 실시간 통신을 구현합니다. 관심 분야와 연락처를 소개합니다.",
	path: "/about"
});

const profilePageJsonLd = buildProfilePageJsonLd({
	siteUrl: getSiteUrl(),
	name: siteMetadata.author,
	alternateName: siteMetadata.name,
	image: siteMetadata.avatar,
	sameAs: siteSocials.filter((social) => !social.href.startsWith("mailto:")).map((social) => social.href)
});

export default function AboutPage() {
	return (
		<>
			<JsonLdScript id="profile-page-json-ld" data={profilePageJsonLd} />
			<Container>
				<div className="short:pt-6 w420:pt-16 pt-10 pb-10 lg:pb-14">
					<AboutProfile />
				</div>
			</Container>
		</>
	);
}
