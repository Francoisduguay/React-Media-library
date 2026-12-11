import { useEffect } from "react";
import { useThemeStore } from "./store";
import { Button } from "@/shared/ui/button";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggle = useThemeStore((state) => state.toggle);

  // Synchronise React avec un système extérieur : la classe dark de <html>.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <Button variant="ghost" onClick={toggle}>
      {theme === "dark" ? "Thème clair" : "Thème sombre"}
    </Button>
  );
}
