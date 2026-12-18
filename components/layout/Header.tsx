"use client";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Header « pilule » en verre liquide : centré, flottant, 44 px de haut.
 * La page active est marquée d'un petit point Champagne.
 */
export function Header() {
  const pathname = usePathname();
  return (
    <header className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
      <nav aria-label="Navigation principale" className="glass pointer-events-auto flex h-11 items-center gap-0.5 rounded-full py-1 pr-1.5 pl-4">
        <NextLink href="/" aria-label="Accueil" className="pr-3 text-sm font-medium tracking-tight">
          M<span className="text-accent">.</span>
        </NextLink>
        {site.nav.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <NextLink
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-9 items-center gap-1.5 px-3 text-[13px] transition-colors",
                active ? "text-text" : "text-text-secondary hover:text-text",
              )}
            >
              {active && <span className="size-1 rounded-full bg-accent" aria-hidden />}
              {item.label}
            </NextLink>
          );
        })}
        <span className="mx-1 h-4 w-px bg-white/10" aria-hidden />
        <ThemeToggle />
        <NextLink href="/contact" className="flex min-h-9 items-center rounded-full bg-white/8 px-3.5 text-[13px] text-text">
          Contact
        </NextLink>
      </nav>
    </header>
  );
}
