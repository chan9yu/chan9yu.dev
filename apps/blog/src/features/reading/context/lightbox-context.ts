import { createContext } from "react";

export type LightboxImage = {
	src: string;
	alt: string;
};

export type LightboxContextValue = {
	openMany: (images: ReadonlyArray<LightboxImage>, startIndex?: number) => void;
};

export const LightboxContext = createContext<LightboxContextValue | null>(null);
