import { cn } from "@/lib/utils";

/**
 * Mini-schéma d'architecture : des boîtes reliées par des flèches. La boîte centrale est mise en avant.
 * `nodes` accepte un tableau, ou une chaîne « A, B, C » (pratique dans les fichiers MDX).
 */
export function ArchitectureDiagram({ nodes: input, className }: { nodes: string[] | string; className?: string }) {
  const nodes = Array.isArray(input) ? input : input.split(",").map((n) => n.trim());
  const middle = Math.floor(nodes.length / 2);
  return (
    <figure className={cn("relative flex aspect-video flex-wrap items-center justify-center gap-2 border border-bg-alt bg-bg px-4 py-7", className)}>
      {nodes.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-text-tertiary">→</span>}
          <span className={cn("label border px-2.5 py-2.5 text-[11px]", i === middle ? "border-accent text-text" : "border-border-strong text-text-secondary")}>{n}</span>
        </span>
      ))}
      <figcaption className="label absolute bottom-2 left-3 text-[11px]">Architecture simplifiée</figcaption>
    </figure>
  );
}
