import { useEffect } from "react";
import { useThemeStore } from "./store";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggle = useThemeStore((state) => state.toggle);

  // Synchronise React avec un système extérieur : la classe dark de <html>.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <button type="button" className="hover:underline" onClick={toggle}>
      {theme === "dark" ? "Thème clair" : "Thème sombre"}
    </button>
  );
}
