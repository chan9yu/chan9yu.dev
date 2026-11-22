import { useColorScheme } from "@dev-blog/ui";
import { Moon } from "lucide-react";

export function ThemeButton() {
	const { colorScheme, setColorScheme } = useColorScheme();
	const isDark = colorScheme === "dark";

	const handleThemeToggle = () => {
		setColorScheme(isDark ? "light" : "dark");
	};

	return (
		<button
			type="button"
			aria-label="어두운 화면"
			aria-pressed={isDark}
			onClick={handleThemeToggle}
			className="rounded-8 text-desktop-text focus-visible:outline-focus-ring grid size-8 cursor-pointer place-items-center focus-visible:outline-2 focus-visible:outline-offset-2"
		>
			<Moon aria-hidden size={18} nonScalingStroke />
		</button>
	);
}
