"use client";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Container } from "@/components/ui/Container";

// La 3D n'est chargée qu'après le reste de la page, jamais côté serveur.
const PointCloud = dynamic(() => import("@/components/three/PointCloud"), { ssr: false });

/** Section « pause » plein écran, épinglée ~1 écran de défilement (≈ 5 s). Effet wow n°1. */
export function Interlude() {
  const ref = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "+=100%", pin: true, scrub: true } },
      );
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <section ref={ref} aria-label="Interlude" className="relative h-svh min-h-[640px] overflow-hidden border-t border-border">
      <div className="absolute inset-0">
        <PointCloud paused={reduced} />
      </div>
      <Container className="relative flex h-full flex-col justify-between pt-24 pb-12">
        <div className="flex max-w-3xl flex-col gap-6">
          <p className="label">Interlude — bougez la souris</p>
          <p className="text-h2 font-medium">
            Chaque interface est faite de milliers de petits détails.{" "}
            <span className="text-text-tertiary">Je les soigne un par un.</span>
          </p>
        </div>
        <div className="h-px bg-border">
          <div ref={bar} className="h-px origin-left bg-accent" />
        </div>
      </Container>
    </section>
  );
}
