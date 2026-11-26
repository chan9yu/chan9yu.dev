import "./index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";

import { portfolioApps } from "./portfolio-apps";
import { PortfolioRoot } from "./portfolio-root";

const appRoutes = portfolioApps.flatMap((app) =>
	app.path === null ? [] : [{ id: app.id, path: app.path, element: null }]
);

const router = createBrowserRouter(
	[
		{ id: "root", path: "/", Component: PortfolioRoot, children: appRoutes },
		{ path: "*", element: <Navigate to="/" replace /> }
	],
	{ basename: "/portfolio" }
);

const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error("index.html에 #root 요소가 없다");
}

createRoot(rootElement).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>
);
