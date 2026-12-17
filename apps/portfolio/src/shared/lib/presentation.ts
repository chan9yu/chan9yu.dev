import { createContext } from "react";

type Presentation = "window" | "screen";

export const PresentationContext = createContext<Presentation | null>(null);
