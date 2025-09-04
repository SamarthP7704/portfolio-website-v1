"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const dark = theme === "dark";
  return (
    <Button aria-label="Toggle theme" variant="ghost" onClick={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <Sun size={18}/> : <Moon size={18}/>}
    </Button>
  );
}
