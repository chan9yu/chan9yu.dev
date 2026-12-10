import type { AppParams, PortfolioApp } from "../../../shared/types/app";

type ScreenContentProps = {
	app: PortfolioApp;
	title: string;
	params: AppParams;
};

export function ScreenContent({ app, title, params }: ScreenContentProps) {
	return (
		<>
			{app.screenHeader === "large-title" && <h1 className="px-4 pt-1 pb-2.5 type-h1-sm text-text-primary">{title}</h1>}
			<app.Content params={params} />
		</>
	);
}
