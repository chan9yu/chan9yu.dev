import { cn } from "@dev-blog/ui";
import Image from "next/image";

type ThumbnailProps = {
	src: string | null;
	alt?: string;
	sizes: string;
	eager?: boolean;
	rounded?: boolean;
	className?: string;
};

export function Thumbnail({ src, alt = "", sizes, eager = false, rounded = false, className }: ThumbnailProps) {
	return (
		<div
			className={cn(
				"relative aspect-og w-full overflow-hidden bg-bg-muted",
				rounded ? "rounded-12" : "border-b border-border-subtle",
				!src && "bg-post-placeholder",
				className
			)}
		>
			{src && (
				<Image src={src} alt={alt} fill loading={eager ? "eager" : "lazy"} sizes={sizes} className="object-cover" />
			)}
		</div>
	);
}
