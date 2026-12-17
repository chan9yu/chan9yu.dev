import { Button } from "@dev-blog/ui";

export function PageLoadError() {
	const handleReloadClick = () => {
		window.location.reload();
	};

	return (
		<div role="alert" className="flex flex-col items-center gap-3 p-4">
			<p className="text-small-md">앱을 열지 못했습니다. 페이지를 새로고침해 주세요.</p>
			<Button kind="filled" size="sm" onClick={handleReloadClick}>
				새로고침
			</Button>
		</div>
	);
}
