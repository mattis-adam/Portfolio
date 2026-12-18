"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Fait apparaître ses enfants au scroll : fondu + 24 px vers le haut. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(ref.current, {
        autoAlpha: 0,
        y: 24,
        duration: 0.8,
        delay,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
