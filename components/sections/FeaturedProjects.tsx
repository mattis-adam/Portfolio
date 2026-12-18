"use client";
import { useRef } from "react";
import NextLink from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Projets phares. Sur grand écran, la rangée s'épingle et défile à l'horizontale (effet wow n°2).
 * Sur mobile ou en mouvement réduit, les cartes s'empilent normalement.
 * Les cartes (Server Components) sont passées en children.
 */
export function FeaturedProjects({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");

  useGSAP(
    () => {
      if (reduced || !desktop || !track.current) return;
      const distance = () => track.current!.scrollWidth - track.current!.clientWidth;
      if (distance() <= 0) return;
      gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true },
      });
    },
    { scope: section, dependencies: [reduced, desktop] },
  );

  return (
    <section ref={section} id="projets" className="border-y border-border bg-surface py-24 lg:py-40">
      <Container>
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-2xl flex-col gap-6">
            <SectionLabel index="01">Projets sélectionnés</SectionLabel>
            <h2 className="text-h2 font-medium">Trois projets, racontés en détail.</h2>
          </div>
          <NextLink href="/projets" className="border-b border-accent pb-1 text-[15px]">Tous les projets →</NextLink>
        </div>
        <div ref={track} className="grid gap-6 lg:flex lg:[&>*]:w-[440px] lg:[&>*]:shrink-0">
          {children}
        </div>
      </Container>
    </section>
  );
}
