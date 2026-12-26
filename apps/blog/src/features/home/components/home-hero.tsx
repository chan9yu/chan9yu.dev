import { PORTFOLIO_ITEM, SOCIAL_ITEMS } from "@/shared/components/social-items";
import { SocialLinks } from "@/shared/components/social-links";

export function HomeHero() {
	return (
		<section aria-labelledby="home-hero-title">
			<p className="mb-2.5 text-caption-md text-text-secondary">프론트엔드 개발자</p>

			<h1 id="home-hero-title" className="mb-5 text-h1-sm text-text-primary w500:text-h1-md">
				안녕하세요, <span className="text-accent-default">여찬규</span>입니다.
			</h1>

			<p className="max-w-160 text-lead-md text-text-primary">
				사용자가 실제로 겪는 경험을 책임지는 개발자입니다. <br className="max-md:hidden" />
				코드는 AI와 함께 쓰고, 무엇을 만들지와 화면이 쓰기 편한지는 직접 판단합니다.
			</p>

			<div className="mt-6">
				<SocialLinks items={[...SOCIAL_ITEMS, PORTFOLIO_ITEM]} />
			</div>

			<p className="mt-8 hidden text-small-md text-text-secondary lg:block">
				이 블로그에는 개발하면서 겪은 문제와 생각을 적습니다.
				<br />
				사용자 경험과 웹 성능, AI와 함께 개발하는 방식을 주로 다룹니다.
			</p>
		</section>
	);
}
