import { cn } from "@dev-blog/ui";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import blogFavicon from "./assets/blog-favicon.png";
import { HomeIndicator } from "./components/home-indicator";
import { LockClock } from "./components/lock-clock";
import { MenuBar } from "./components/menu-bar";
import { StatusBar } from "./components/status-bar";
import { UnlockForm } from "./components/unlock-form";
import type { UnlockResult } from "./utils/unlock";

type AppProps = {
	linkUnlockRequest: Promise<UnlockResult> | null;
};

export function App({ linkUnlockRequest }: AppProps) {
	const mainRef = useRef<HTMLElement>(null);
	const [isFadingOut, setIsFadingOut] = useState(false);

	const handleUnlock = async () => {
		flushSync(() => setIsFadingOut(true));
		const main = mainRef.current;
		if (main === null) {
			throw new Error("잠금 화면의 main 요소가 그려지지 않았다");
		}

		await Promise.allSettled(main.getAnimations().map((animation) => animation.finished));
		window.location.reload();
	};

	return (
		<div className="flex min-h-dvh flex-col">
			<div aria-hidden="true" className="lock-wallpaper fixed left-0 -z-10" />
			<MenuBar />
			<StatusBar />

			<main
				ref={mainRef}
				className={cn(
					"desktop:justify-center desktop:pb-17 motion-safe:duration-base flex flex-1 flex-col items-center motion-safe:transition-opacity motion-safe:ease-in",
					isFadingOut && "opacity-0"
				)}
			>
				<LockClock />
				<div className="desktop:flex-none desktop:gap-6 desktop:pb-0 flex flex-1 flex-col items-center justify-center gap-5 pb-46">
					<div className="desktop:gap-3.5 flex flex-col items-center gap-5">
						<img src={blogFavicon} alt="" className="rounded-20 size-18 border border-white/16" />
						<h1 className="text-h3-md text-desktop-text">개발자 여찬규</h1>
					</div>
					<UnlockForm linkUnlockRequest={linkUnlockRequest} onUnlock={handleUnlock} />
				</div>
			</main>

			<HomeIndicator />
		</div>
	);
}
