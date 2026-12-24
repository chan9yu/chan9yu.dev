type EmptyDesktopHintProps = {
	id: string;
};

export function EmptyDesktopHint({ id }: EmptyDesktopHintProps) {
	return (
		<div className="absolute inset-x-0 top-0 bottom-24 flex items-center justify-center">
			<section
				id={id}
				tabIndex={-1}
				aria-labelledby={`${id}-title`}
				className="flex flex-col items-center gap-1.5 text-center outline-none"
			>
				<h2 id={`${id}-title`} className="text-h3-sm text-desktop-text">
					열려 있는 창이 없습니다
				</h2>
				<p className="text-small-md text-desktop-text-dim">아래 독에서 앱을 열거나 오른쪽 파일을 눌러 보세요.</p>
			</section>
		</div>
	);
}
