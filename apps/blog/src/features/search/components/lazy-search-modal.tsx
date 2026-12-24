import dynamic from "next/dynamic";

export const LazySearchModal = dynamic(() => import("./search-modal").then((module) => module.SearchModal), {
	ssr: false
});
