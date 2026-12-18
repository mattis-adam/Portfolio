"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Titre révélé ligne par ligne, par un masque qui glisse. Reste lisible par les lecteurs d'écran. */
export function SplitHeading({ as: Tag = "h1", className, children }: { as?: "h1" | "h2"; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      const split = SplitText.create(ref.current, { type: "lines", mask: "lines", aria: "auto" });
      gsap.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.06, ease: "expo.out" });
      return () => split.revert();
    },
    { scope: ref, dependencies: [reduced] },
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
