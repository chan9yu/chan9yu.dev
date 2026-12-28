import { Button } from "@chan9yu/ui";
import type { ReactNode } from "react";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import { profile } from "../../../shared/lib/profile";
import { resumeUrl } from "../../../shared/lib/resume";
import { readme } from "../content/readme";
import { CopyEmailButton } from "./copy-email-button";
import { ReadmeLead } from "./readme-lead";

type ReadmePageProps = {
	products: ReactNode;
	sideProjects: ReactNode;
};

export function ReadmePage({ products, sideProjects }: ReadmePageProps) {
	const [firstLine, secondLine] = readme.headline;

	return (
		<div className="flex justify-center px-6 pt-4 pb-3 break-keep">
			<article className="flex w-full max-w-180 flex-col">
				<header className="flex flex-col gap-2">
					<AppIcon name="doc" size={40} />
					<h1 className="text-h1-md text-text-primary">
						{firstLine}
						<br />
						{secondLine}
					</h1>
				</header>
				<ReadmeLead className="pt-2.5 text-body-md text-text-secondary" />
				<div className="flex flex-wrap items-center gap-2.5 pt-3">
					<Button as="a" href={`mailto:${profile.email}`} kind="filled" size="md">
						메일 보내기
					</Button>
					{resumeUrl && (
						<Button as="a" href={resumeUrl} target="_blank" rel="noreferrer" kind="tinted" size="md">
							이력서 PDF
						</Button>
					)}
					<div className="flex items-center gap-1 pl-2">
						<span className="text-small-md text-text-secondary">{profile.email}</span>
						<CopyEmailButton email={profile.email} />
					</div>
				</div>
				<div className="pt-4">{products}</div>
				<div className="mt-2 border-t border-border-subtle pt-2">{sideProjects}</div>
			</article>
		</div>
	);
}
