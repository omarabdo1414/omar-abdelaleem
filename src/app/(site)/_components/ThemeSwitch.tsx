"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "next-themes";

export default function ThemeSwitch() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="fixed right-6 top-18 z-50 rounded-full border border-gray-200 bg-black/90 p-2 shadow-lg backdrop-blur-sm transition-transform hover:scale-110 dark:border-gray-700 dark:bg-gray-500"
      aria-label="Toggle theme"
    >
      <FiMoon aria-hidden="true" className="h-5 w-5 text-gray-200 dark:hidden" />
      <FiSun aria-hidden="true" className="hidden h-5 w-5 text-yellow-400 dark:block" />
    </button>
  );
}
