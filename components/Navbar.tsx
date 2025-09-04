"use client";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { usePathname } from "next/navigation";
import { cn } from "./ui/utils";
const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];
export default function Navbar() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-950/60 border-b border-slate-200/60 dark:border-slate-800/60">
      <div className="container h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold">Samarth<span className="text-brand">.dev</span></Link>
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href} className={cn("text-sm hover:text-brand", path === l.href ? "active" : "")}>{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden sm:inline-block text-sm underline underline-offset-4">Hire me</a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
