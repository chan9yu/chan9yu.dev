"use client";

import { Button } from "@dev-blog/ui";
import Link from "next/link";

import { Container } from "@/shared/components/container";
import { ErrorState } from "@/shared/components/error-state";

type ErrorPageProps = {
	error: unknown;
	retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
	return (
		<Container>
			<div className="pt-10">
				<ErrorState
					error={error}
					onRetry={retry}
					home={
						<Button as={Link} href="/" size="sm">
							홈으로
						</Button>
					}
				/>
			</div>
		</Container>
	);
}
