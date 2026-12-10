"use client";

import { cn } from "@dev-blog/ui";
import type { LucideIcon } from "lucide-react";
import { Check, Copy, X } from "lucide-react";
import type { ComponentProps } from "react";
import { useEffect, useRef, useState } from "react";

const COPIED_FEEDBACK_MS = 2000;

type CopyStatus = "idle" | "copied" | "failed";

const COPY_LABEL: Record<CopyStatus, string> = {
	idle: "코드 복사",
	copied: "복사됨",
	failed: "복사 실패"
};

const COPY_ICON: Record<CopyStatus, LucideIcon> = {
	idle: Copy,
	copied: Check,
	failed: X
};

const COPY_BUTTON_CLASS = cn(
	"absolute top-2 right-2 inline-flex size-11 cursor-pointer items-center justify-center",
	"rounded-8 border border-border-control bg-bg-default text-text-secondary",
	"opacity-0 transition-colors group-hover:opacity-100 focus-visible:opacity-100",
	"hover:text-text-primary focus-visible:control-focus"
);

type MdxPreProps = ComponentProps<"pre">;

export function MdxPre({ className, children, ...rest }: MdxPreProps) {
	const preRef = useRef<HTMLPreElement>(null);
	const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

	useEffect(() => {
		if (copyStatus === "idle") return;
		const timerId = window.setTimeout(() => setCopyStatus("idle"), COPIED_FEEDBACK_MS);
		return () => window.clearTimeout(timerId);
	}, [copyStatus]);

	const handleCopy = async () => {
		const pre = preRef.current;
		if (!pre) return;

		try {
			await navigator.clipboard.writeText(pre.innerText);
			setCopyStatus("copied");
		} catch (error) {
			console.warn("[mdx-pre] clipboard write failed", error);
			setCopyStatus("failed");
		}
	};

	const StatusIcon = COPY_ICON[copyStatus];

	return (
		<div className="group relative my-6">
			<div className="relative">
				<pre
					ref={preRef}
					className={cn(
						"overflow-x-auto rounded-12 border border-border-subtle bg-bg-subtle p-4 text-mono-md",
						className
					)}
					{...rest}
				>
					{children}
				</pre>
				<button
					type="button"
					onClick={handleCopy}
					aria-label={COPY_LABEL[copyStatus]}
					className={cn(
						COPY_BUTTON_CLASS,
						copyStatus === "failed" && "border-danger text-danger opacity-100 hover:text-danger"
					)}
				>
					<StatusIcon className="size-4" aria-hidden />
				</button>
			</div>
			<span role="status" aria-live="polite" className="sr-only">
				{copyStatus === "copied" && "코드가 복사되었습니다"}
				{copyStatus === "failed" && "복사에 실패했습니다"}
			</span>
		</div>
	);
}
