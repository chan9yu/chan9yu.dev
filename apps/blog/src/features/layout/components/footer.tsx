import { cn } from "@chan9yu/ui";

import { Container } from "@/shared/components/container";
import { APP_VERSION } from "@/shared/config/site";

import { FOOTER_LINKS } from "../constants/footer";

export function Footer() {
	return (
		<>
			<footer className="mt-24 border-t border-border-subtle pt-12 pb-8">
				<Container>
					<div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
						<div className="space-y-2">
							<p className="text-label-md text-text-primary">@chan9yu&apos;s dev blog</p>
							<p className="text-small-md text-text-secondary">
								개발하면서 얻은 아이디어와 경험을 기록하는 블로그
								<br />
								사용자 경험과 AI와 함께 개발하는 방식에 대한 생각을 담습니다.
							</p>
						</div>

						<nav className="flex flex-wrap items-center gap-6" aria-label="푸터 링크">
							{FOOTER_LINKS.map((link) => (
								<a
									key={link.href}
									href={link.href}
									target={link.isExternal ? "_blank" : undefined}
									rel={link.isExternal ? "noopener noreferrer" : undefined}
									className={cn(
										"-my-1 inline-flex items-center gap-1.5 py-1",
										"rounded-6 text-label-md text-text-secondary",
										"transition-colors hover:text-accent-default focus-visible:control-focus"
									)}
								>
									{link.icon}
									{link.label}
									{link.isExternal && <span className="sr-only"> (새 창에서 열림)</span>}
								</a>
							))}
						</nav>
					</div>

					<div
						className={cn("mt-8 border-t border-border-subtle pt-6", "text-center text-caption-md text-text-secondary")}
					>
						<span>© {new Date().getFullYear()} chan9yu. All rights reserved.</span>
					</div>
				</Container>
			</footer>

			<a
				href={`https://github.com/chan9yu/chan9yu.dev/releases/tag/v${APP_VERSION}`}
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
