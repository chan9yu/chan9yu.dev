import { cn } from "@dev-blog/ui";
import { Rss } from "lucide-react";
import type { ReactNode } from "react";

import { Container } from "@/shared/components/container";
import { APP_VERSION } from "@/shared/config/site";

type FooterLink = {
	href: string;
	label: string;
	external: boolean;
	icon?: ReactNode;
};

const FOOTER_LINKS: ReadonlyArray<FooterLink> = [
	{ href: "/rss", label: "RSS", external: true, icon: <Rss className="size-4" aria-hidden /> },
	{ href: "https://github.com/chan9yu", label: "GitHub", external: true },
	{ href: "mailto:dev.cgyeo@gmail.com", label: "Email", external: false }
];

const BUILD_YEAR = new Date().getFullYear();

export function Footer() {
	return (
		<>
			<footer className="mt-24 border-t border-border-subtle pt-12 pb-8">
				<Container>
					<div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
						<div className="space-y-2">
							<p className="text-label-md text-text-primary">@chan9yu&apos;s dev blog</p>
							<p className="text-small-md text-text-secondary">
								프론트엔드 개발의 아이디어와 경험을 기록하는 개발 블로그
								<br />
								코드와 디자인, 사용자 경험을 아우르는 인사이트를 담습니다.
							</p>
						</div>

						<nav className="flex flex-wrap items-center gap-6" aria-label="푸터 링크">
							{FOOTER_LINKS.map((link) => (
								<a
									key={link.href}
									href={link.href}
									target={link.external ? "_blank" : undefined}
									rel={link.external ? "noopener noreferrer" : undefined}
									className={cn(
										"-my-1 inline-flex items-center gap-1.5 py-1",
										"rounded-6 text-label-md text-text-secondary",
										"transition-colors hover:text-accent-default focus-visible:control-focus"
									)}
								>
									{link.icon}
									{link.label}
									{link.external && <span className="sr-only"> (새 창에서 열림)</span>}
								</a>
							))}
						</nav>
					</div>

					<div
						className={cn("mt-8 border-t border-border-subtle pt-6", "text-center text-caption-md text-text-secondary")}
					>
						<span>© {BUILD_YEAR} chan9yu. All rights reserved.</span>
					</div>
				</Container>
			</footer>

			<a
				href={`https://github.com/chan9yu/dev-blog/releases/tag/v${APP_VERSION}`}
				target="_blank"
				rel="noopener noreferrer"
				className={cn(
					"fixed bottom-3 left-2 z-raised hidden py-1",
					"rounded-6 text-caption-md text-text-secondary",
					"transition-colors hover:text-accent-default focus-visible:control-focus",
					"lg:inline-block xl:left-4 print:hidden"
				)}
				aria-label={`현재 배포 버전 v${APP_VERSION} (GitHub Release 보기)`}
			>
				v{APP_VERSION}
			</a>
		</>
	);
}
