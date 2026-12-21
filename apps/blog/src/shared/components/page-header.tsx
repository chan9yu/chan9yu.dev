import { cn } from "@dev-blog/ui";

type PageHeaderProps = {
	title: string;
	description: string;
	isUnderlined?: boolean;
};

export function PageHeader({ title, description, isUnderlined = false }: PageHeaderProps) {
	return (
		<header className="mb-8 flex flex-col items-start gap-2.5">
			<h1 className={cn("text-h2-sm text-text-primary", isUnderlined && "border-b-2 border-border-subtle pb-2")}>
				{title}
			</h1>
			<p className="text-small-md text-text-secondary">{description}</p>
		</header>
	);
}
