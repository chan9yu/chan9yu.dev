import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { useLightbox } from "../hooks/use-lightbox";
import { LightboxProvider } from "./lightbox-provider";

function SingleOpener() {
	const { open } = useLightbox();
	const handleOpen = () => open({ src: "/a.png", alt: "image-a" });
	return (
		<button type="button" onClick={handleOpen}>
			open single
		</button>
	);
}

type MultiOpenerProps = { startIndex?: number };

function MultiOpener({ startIndex = 0 }: MultiOpenerProps) {
	const { openMany } = useLightbox();
	const images = [
		{ src: "/a.png", alt: "image-a" },
		{ src: "/b.png", alt: "image-b" },
		{ src: "/c.png", alt: "image-c" }
	];
	const handleOpen = () => openMany(images, startIndex);
	return (
		<button type="button" onClick={handleOpen}>
			open many
		</button>
	);
}

afterEach(() => {
	cleanup();
});

describe("LightboxProvider + ImageLightbox", () => {
	it("이미지가 하나면 확대 화면에 이동 버튼을 표시하지 않는다", async () => {
		const user = userEvent.setup();
		render(
			<LightboxProvider>
				<SingleOpener />
			</LightboxProvider>
		);

		await user.click(screen.getByRole("button", { name: "open single" }));

		expect(await screen.findByRole("dialog")).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: /이전 이미지/ })).not.toBeInTheDocument();
		expect(screen.queryByRole("button", { name: /다음 이미지/ })).not.toBeInTheDocument();
	});

	it("이전과 다음 버튼으로 첫 이미지와 마지막 이미지 사이를 순환한다", async () => {
		const user = userEvent.setup();
		render(
			<LightboxProvider>
				<MultiOpener startIndex={1} />
			</LightboxProvider>
		);

		await user.click(screen.getByRole("button", { name: "open many" }));
		expect((await screen.findByRole("img", { name: "image-b" })).tagName).toBe("IMG");

		await user.click(screen.getByRole("button", { name: /다음 이미지/ }));
		expect(await screen.findByRole("img", { name: "image-c" })).toBeInTheDocument();

		await user.click(screen.getByRole("button", { name: /다음 이미지/ }));
		expect(await screen.findByRole("img", { name: "image-a" })).toBeInTheDocument();

		await user.click(screen.getByRole("button", { name: /이전 이미지/ }));
		expect(await screen.findByRole("img", { name: "image-c" })).toBeInTheDocument();

		await user.click(screen.getByRole("button", { name: /이전 이미지/ }));
		expect(await screen.findByRole("img", { name: "image-b" })).toBeInTheDocument();
	});

	it("좌우 방향키로 이미지를 넘긴다", async () => {
		const user = userEvent.setup();
		render(
			<LightboxProvider>
				<MultiOpener />
			</LightboxProvider>
		);

		await user.click(screen.getByRole("button", { name: "open many" }));
		await screen.findByRole("img", { name: "image-a" });

		await user.keyboard("{ArrowRight}");
		expect(await screen.findByRole("img", { name: "image-b" })).toBeInTheDocument();

		await user.keyboard("{ArrowLeft}");
		expect(await screen.findByRole("img", { name: "image-a" })).toBeInTheDocument();
	});
});
