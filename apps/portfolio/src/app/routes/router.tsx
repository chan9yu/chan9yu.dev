import { createBrowserRouter, Navigate } from "react-router";

import { portfolioApps } from "../config/portfolio-apps";
import { PortfolioRoot } from "./portfolio-root";

const appRoutes = portfolioApps.flatMap((app) =>
	app.path === null ? [] : [{ id: app.id, path: app.path, element: null }]
);

export const router = createBrowserRouter(
	[
		{ id: "root", path: "/", Component: PortfolioRoot, children: appRoutes },
		{ path: "*", element: <Navigate to="/" replace /> }
	],
	{ basename: "/portfolio" }
);
