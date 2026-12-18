import { competences } from "@/lib/parcours";

/** Compétences groupées par domaine, chacune reliée aux projets qui la prouvent. */
export function SkillsGrid() {
  return (
    <div className="flex flex-col gap-4">
      <p className="label">Compétences, reliées aux projets qui les prouvent</p>
      <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
        {competences.map((c) => (
          <div key={c.domaine} className="flex flex-col gap-3 bg-bg p-5">
            <h3 className="font-medium">{c.domaine}</h3>
            <p className="text-sm text-text-secondary">{c.items.join(", ")}</p>
            <p className="label text-accent">→ Projets {c.projets.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
