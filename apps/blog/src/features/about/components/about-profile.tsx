import { cn } from "@dev-blog/ui";
import Image from "next/image";
import type { PropsWithChildren } from "react";

import { SOCIAL_ITEMS } from "@/shared/components/social-items";
import { SocialLinks } from "@/shared/components/social-links";
import { SITE_METADATA } from "@/shared/config/site";

type AboutProfileProps = PropsWithChildren;

export function AboutProfile({ children }: AboutProfileProps) {
	return (
		<article>
			<h1 className={cn("mb-6 border-b border-border-subtle pb-5", "text-h2-md text-text-primary w500:text-h1-md")}>
				About
			</h1>

			<div className="mb-14 flex flex-wrap items-center gap-6">
				<div
					className={cn(
						"relative size-28 shrink-0 overflow-hidden",
						"rounded-12 border border-border-subtle bg-bg-subtle"
					)}
				>
					<Image
						src={SITE_METADATA.avatar}
						alt={`${SITE_METADATA.author} 프로필 사진`}
						fill
						sizes="112px"
						className="object-cover"
						loading="eager"
					/>
				</div>
				<div className="min-w-0">
					<h2 className="mb-1.5 text-h3-sm text-text-primary">여찬규 (Chan9yu)</h2>
					<p className="mb-3.5 text-small-md text-text-secondary">Frontend Engineer</p>
					<SocialLinks items={SOCIAL_ITEMS} size="compact" />
				</div>
			</div>

			<section className="prose prose-about" aria-label="소개">
				{children}
			</section>
		</article>
	);
}
