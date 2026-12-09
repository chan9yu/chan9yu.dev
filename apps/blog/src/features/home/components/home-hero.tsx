import { SOCIAL_ITEMS } from "@/shared/components/social-items";
import { SocialLinks } from "@/shared/components/social-links";

export function HomeHero() {
	return (
		<section aria-labelledby="home-hero-title">
			<p className="mb-2.5 text-caption-md text-text-secondary">프론트엔드 개발자</p>

			<h1 id="home-hero-title" className="mb-5 text-h1-sm text-text-primary w500:text-h1-md">
				안녕하세요, <span className="text-accent-default">여찬규</span>입니다.
			</h1>

			<p className="max-w-160 text-lead-md text-text-primary">
				사용자 경험과 인터페이스 개선에 중점을 두고 끊임없이 배우고 성장하는 개발자입니다. 디자인과 개발 사이에서 최적의
				균형을 찾는 데 열정을 가지고 있습니다.
			</p>

			<div className="mt-6">
				<SocialLinks items={SOCIAL_ITEMS} />
			</div>

			<p className="mt-8 hidden text-small-md text-text-secondary lg:block">
				이 블로그는 프론트엔드 개발 과정에서 배운 것들과 경험을 기록하고 공유하는 공간입니다. React, TypeScript, 웹 성능
				최적화 등 실무에서 마주하는 다양한 주제를 다룹니다.
			</p>
		</section>
	);
}
