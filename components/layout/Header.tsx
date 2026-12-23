"use client";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "motion/react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

// La courbe ease-out du design system, utilisée pour le glissement.
const glissement = { duration: 0.4, ease: [0.16, 1, 0.3, 1] } as const;

export function Header() {
  const pathname = usePathname();

  return (
    // reducedMotion="user" : si le visiteur a activé « réduire les animations »,
    // Motion déplace la pilule sans l'animer.
    <MotionConfig reducedMotion="user" transition={glissement}>
      <header className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
        <nav
          aria-label="Navigation principale"
          className="glass pointer-events-auto flex h-11 items-center gap-0.5 rounded-full py-1 pr-1.5 pl-4"
        >
          <NextLink href="/" aria-label="Home" className="pr-3 text-sm font-medium tracking-tight">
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
                  "relative flex min-h-9 items-center px-3 text-[13px] transition-colors",
                  active ? "text-text" : "text-text-secondary hover:text-text",
                )}
              >

                {active && (
                  <motion.span
                    layoutId="onglet-actif"
                    className="absolute inset-0 rounded-full bg-white/8"
                    aria-hidden
                  />
                )}
                <span className="relative">{item.label}</span>
              </NextLink>
            );
          })}

          <span className="mx-1 h-4 w-px bg-white/10" aria-hidden />
          <ThemeToggle />
        </nav>
      </header>
    </MotionConfig>
  );
}
