import { cn, useColorScheme } from "@dev-blog/ui";
import { Moon } from "lucide-react";

type ThemeButtonProps = {
	className: string;
};

export function ThemeButton({ className }: ThemeButtonProps) {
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
			className={cn(
				"focus-visible:outline-focus-ring grid size-8 cursor-pointer place-items-center focus-visible:outline-2 focus-visible:outline-offset-2",
				className
			)}
		>
			<Moon aria-hidden size={18} nonScalingStroke />
		</button>
	);
}
