import Image from "next/image";

import { getAboutContent } from "@/features/about/server/get-about-content";
import { CustomMDX } from "@/features/reading/components/custom-mdx";
import { socialItems } from "@/shared/components/social-items";
import { SocialLinks } from "@/shared/components/social-links";
import { siteMetadata } from "@/shared/config/site";

export function AboutProfile() {
	const aboutMdx = getAboutContent();

	return (
		<article>
			<h1 className="text-foreground tracking-hero border-border-subtle mb-6 border-b pb-5 text-4xl leading-tight font-extrabold">
				About
			</h1>

			<div className="mb-14 flex flex-wrap items-center gap-6">
				<div className="bg-bg-subtle border-border-subtle relative size-28 shrink-0 overflow-hidden rounded-lg border">
					<Image
						src={siteMetadata.avatar}
						alt={`${siteMetadata.author} 프로필 사진`}
						fill
						sizes="112px"
						className="object-cover"
						loading="eager"
					/>
				</div>
				<div className="min-w-0">
					<h2 className="text-foreground mb-1.5 text-xl font-bold tracking-tight">여찬규 (Chan9yu)</h2>
					<p className="text-muted-foreground text-14 mb-3.5">Frontend Engineer</p>
					<SocialLinks items={socialItems} size="compact" />
				</div>
			</div>

			<section className="prose prose-about" aria-label="소개">
				<CustomMDX source={aboutMdx} />
			</section>
		</article>
	);
}
