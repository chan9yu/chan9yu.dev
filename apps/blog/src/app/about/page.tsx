import type { Metadata } from "next";

import { AboutProfile } from "@/features/about/components/about-profile";
import { PROFILE_PAGE_JSON_LD } from "@/features/about/constants/profile";
import { getAboutContent } from "@/features/about/server/get-about-content";
import { CustomMdx } from "@/features/reading/components/custom-mdx";
import { Container } from "@/shared/components/container";
import { buildMetadata } from "@/shared/seo/build-metadata";
import { JsonLdScript } from "@/shared/seo/json-ld-script";

export const metadata: Metadata = buildMetadata({
	title: "프론트엔드 개발자 여찬규 소개",
	description:
		"사용자가 실제로 겪는 경험을 책임지는 프론트엔드 개발자 여찬규입니다. 코드는 AI와 함께 쓰고 무엇을 만들지는 직접 판단합니다. 사용하는 기술과 관심 분야, 연락처를 소개합니다.",
	path: "/about"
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
