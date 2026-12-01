import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="
        grid size-10 cursor-pointer
        place-items-center rounded-lg
        border border-line
        bg-surface-hover text-primary
        transition-all duration-300
        hover:border-neutral-400
        hover:bg-neutral-300
        dark:border-neutral-700
        dark:bg-neutral-900
        dark:text-neutral-200
        dark:hover:border-neutral-600
        dark:hover:bg-neutral-800
      "
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}
