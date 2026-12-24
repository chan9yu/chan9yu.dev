"use client";

import { IconButton, useColorScheme } from "@dev-blog/ui";
import { Moon, Sun } from "lucide-react";

export function ThemeSwitcher() {
	const { colorScheme, setColorScheme } = useColorScheme();
	const isDark = colorScheme === "dark";

	const handleToggle = () => {
		if (colorScheme === null) return;
		setColorScheme(isDark ? "light" : "dark");
	};

	return (
		<IconButton
			onClick={handleToggle}
			label="어두운 화면"
			aria-pressed={isDark}
			icon={colorScheme === null ? null : isDark ? <Sun /> : <Moon />}
		/>
	);
}
