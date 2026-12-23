"use client";
import { useLayoutEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

// Courbe ease-out du design system.
const easeOut = [0.16, 1, 0.3, 1] as const;
// Le bord avant part vite, le bord arrière suit plus lentement : la pilule s'étire puis se resserre.
const avant = { duration: 0.35, ease: easeOut };
const arriere = { duration: 0.6, ease: easeOut };

type Position = { left: number; right: number };

/**
 * Header « pilule » en verre liquide.
 * Une seule pilule claire glisse sous les onglets, comme une goutte :
 * elle suit le survol (souris ou clavier) et revient sur la page active.
 */
export function Header() {
  const pathname = usePathname();
  const reduire = useReducedMotion();

  // L'onglet survolé (null = aucun).
  const [survole, setSurvole] = useState<string | null>(null);
  // L'onglet de la page courante (undefined sur l'accueil).
  const actif = site.nav.find((item) => pathname.startsWith(item.href))?.href;
  // La pilule va sur l'onglet survolé, sinon elle revient sur l'onglet actif.
  const cible = survole ?? actif;

  // Références vers les éléments du DOM : le conteneur des onglets et chaque onglet.
  const conteneur = useRef<HTMLDivElement>(null);
  const onglets = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Position de la pilule, en pixels depuis les bords du conteneur.
  const [position, setPosition] = useState<Position | null>(null);
  // Sens du dernier déplacement : 1 = vers la droite, -1 = vers la gauche.
  const [sens, setSens] = useState<1 | -1>(1);

  // Après chaque rendu où la cible change, on mesure l'onglet visé (avant que l'écran ne se peigne).
  useLayoutEffect(() => {
    const boite = conteneur.current;
    const onglet = cible ? onglets.current[cible] : null;
    if (!boite || !onglet) return;
    const nouvelle = {
      left: onglet.offsetLeft,
      right: boite.offsetWidth - onglet.offsetLeft - onglet.offsetWidth,
    };
    setPosition((ancienne) => {
      if (ancienne) setSens(nouvelle.left > ancienne.left ? 1 : -1);
      return nouvelle;
    });
  }, [cible]);

  // Vers la droite, c'est le bord droit qui mène ; vers la gauche, le bord gauche.
  const transition = reduire
    ? { duration: 0 }
    : sens === 1
      ? { left: arriere, right: avant, opacity: avant }
      : { left: avant, right: arriere, opacity: avant };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
      <nav
        aria-label="Main navigation"
        className="glass pointer-events-auto flex h-11 items-center gap-0.5 rounded-full py-1 pr-1.5 pl-4"
      >
        <NextLink href="/" aria-label="Home" className="pr-3 text-sm font-medium tracking-tight">
          M<span className="text-accent">.</span>
        </NextLink>

        <div ref={conteneur} className="relative flex" onMouseLeave={() => setSurvole(null)}>
          {/* La pilule unique : on anime ses bords gauche et droit séparément. */}
          {position && (
            <motion.span
              aria-hidden
              className="absolute inset-y-0 rounded-full bg-pill"
              initial={false}
              animate={{ ...position, opacity: cible ? 1 : 0 }}
              transition={transition}
            />
          )}

          {site.nav.map((item) => {
            const estActif = item.href === actif;
            return (
              <NextLink
                key={item.href}
                ref={(el) => {
                  onglets.current[item.href] = el;
                }}
                href={item.href}
                aria-current={estActif ? "page" : undefined}
                onMouseEnter={() => setSurvole(item.href)}
                onFocus={() => setSurvole(item.href)}
                onBlur={() => setSurvole(null)}
                className={cn(
                  "relative flex min-h-9 items-center px-3 text-[13px] transition-colors",
                  estActif || item.href === cible ? "text-text" : "text-text-secondary",
                )}
              >
                {item.label}
              </NextLink>
            );
          })}
        </div>

        <span className="mx-1 h-4 w-px bg-border" aria-hidden />
        <ThemeToggle />
      </nav>
    </header>
  );
}
