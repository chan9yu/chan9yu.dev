type PostDateProps = {
	date: string;
	className: string;
};

export function PostDate({ date, className }: PostDateProps) {
	return (
		<time dateTime={date.replaceAll(".", "-")} className={className}>
			{date}
		</time>
	);
}
