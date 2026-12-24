"use client";

import "@/shared/styles/globals.css";

import { Button } from "@dev-blog/ui";
import { colorSchemeScript } from "@dev-blog/ui/color-scheme";

import { ErrorState } from "@/shared/components/error-state";

type GlobalErrorProps = {
	error: unknown;
	retry: () => void;
};

export default function GlobalError({ error, retry }: GlobalErrorProps) {
	return (
		<html lang="ko" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
			</head>
			<body>
				<title>오류가 발생했습니다 | chan9yu</title>
				<main className="mx-auto max-w-prose px-6 py-12">
					<ErrorState
						error={error}
						onRetry={retry}
						home={
							<Button as="a" href="/" size="sm">
								홈으로
							</Button>
						}
					/>
				</main>
			</body>
		</html>
	);
}
