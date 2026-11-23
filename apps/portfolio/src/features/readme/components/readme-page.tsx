import { Button, buttonStyles } from "@dev-blog/ui";
import type { ReactNode } from "react";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import { profile } from "../../../shared/lib/profile";
import { readme } from "../content/readme";
import { CopyEmailButton } from "./copy-email-button";
import { ReadmeLead } from "./readme-lead";

type ReadmePageProps = {
	products: ReactNode;
};

export function ReadmePage({ products }: ReadmePageProps) {
	const [firstLine, secondLine] = readme.headline;

	return (
		<div className="flex justify-center px-6 pt-9 pb-4 break-keep">
			<article className="flex w-full max-w-180 flex-col">
				<header className="flex flex-col gap-3.5">
					<AppIcon name="doc" size={48} />
					<h1 className="text-h1-md text-text-primary">
						{firstLine}
						<br />
						{secondLine}
					</h1>
				</header>
				<ReadmeLead className="text-body-md text-text-secondary pt-2.5" />
				<div className="flex flex-wrap items-center gap-2.5 pt-4.5">
					<a href={`mailto:${profile.email}`} className={buttonStyles({ kind: "filled", size: "md" })}>
						메일 보내기
					</a>
					<Button kind="tinted" size="md" disabled className="disabled:opacity-100">
						이력서 PDF
					</Button>
					<div className="flex items-center gap-1 pl-2">
						<span className="text-small-md text-text-secondary">{profile.email}</span>
						<CopyEmailButton email={profile.email} />
					</div>
				</div>
				<div className="pt-7">{products}</div>
			</article>
		</div>
	);
}
