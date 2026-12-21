"use client";

import { cn, useClipboard } from "@dev-blog/ui";
import { Check, Copy, X } from "lucide-react";
import type { ComponentProps } from "react";
import { useRef } from "react";

import { COPIED_FEEDBACK_MS, COPY_LABEL } from "../constants/mdx-pre";

type MdxPreProps = ComponentProps<"pre">;

export function MdxPre({ className, children, ...rest }: MdxPreProps) {
	const preRef = useRef<HTMLPreElement>(null);
	const { copy, status: copyStatus } = useClipboard(COPIED_FEEDBACK_MS);

	const handleCopy = () => {
		const pre = preRef.current;
		if (!pre) {
			return;
		}

		void copy(pre.innerText);
	};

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
						"absolute top-2 right-2 inline-flex size-11 cursor-pointer items-center justify-center",
						"rounded-8 border border-border-control bg-bg-default text-text-secondary",
						"opacity-0 transition-colors group-hover:opacity-100 focus-visible:opacity-100",
						"hover:text-text-primary focus-visible:control-focus",
						copyStatus === "failed" && "border-danger text-danger opacity-100 hover:text-danger"
					)}
				>
					{copyStatus === "idle" && <Copy className="size-4" aria-hidden />}
					{copyStatus === "copied" && <Check className="size-4" aria-hidden />}
					{copyStatus === "failed" && <X className="size-4" aria-hidden />}
				</button>
			</div>
			<span role="status" aria-live="polite" className="sr-only">
				{copyStatus === "copied" && "코드가 복사되었습니다"}
				{copyStatus === "failed" && "복사에 실패했습니다"}
			</span>
		</div>
	);
}
