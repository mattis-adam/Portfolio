import { parcours } from "@/lib/parcours";

/** Parcours : liste sémantique, lisible sans animation. */
export function Timeline() {
  return (
    <ol className="border-t border-border">
      {parcours.map((p, i) => (
        <li key={i} className="flex flex-wrap gap-x-8 gap-y-2 border-b border-border py-6">
          <span className="label w-28 pt-1">{p.annee}</span>
          <span className="flex flex-1 flex-col">
            <span className="font-medium">{p.titre}</span>
            <span className="text-[15px] text-text-tertiary">{p.lieu}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
