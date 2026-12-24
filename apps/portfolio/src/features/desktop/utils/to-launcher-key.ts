import type { Launcher } from "../../../shared/types/layout";

export function toLauncherKey(launcher: Launcher) {
	switch (launcher.target.kind) {
		case "route":
			return launcher.target.to;
		case "window":
			return launcher.target.appId;
		case "external":
		case "unavailable":
			return null;
	}
}
