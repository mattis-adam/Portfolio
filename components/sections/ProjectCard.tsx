import NextLink from "next/link";
import type { Project } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

/** Carte projet : schéma (pas de capture), chiffre clé, rôle, tags, preuves cliquables. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="flex h-full flex-col gap-5 border border-border bg-bg p-6">
      <div className="relative">
        <ArchitectureDiagram nodes={project.architecture} />
        {project.confidentiel && <span className="label absolute top-2.5 left-3 text-[11px] text-accent">Confidentiel — anonymisé</span>}
      </div>
      <div className="flex justify-between gap-4">
        <span className="label">{String(index + 1).padStart(2, "0")}</span>
        <span className="label text-right">{project.contexte}</span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-h3 font-medium">{project.titre}</h3>
        <p className="text-[15px] text-text-secondary">{project.resume}</p>
      </div>
      <p className="flex items-baseline gap-3 border-y border-bg-alt py-4">
        <span className="text-[32px] font-medium tracking-tight text-accent">{project.chiffre.valeur}</span>
        <span className="text-sm text-text-tertiary">{project.chiffre.libelle}</span>
      </p>
      <p className="text-sm text-text-secondary"><span className="label mr-2">Rôle</span>{project.role}</p>
      <ul className="flex flex-wrap gap-2">
        {project.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
        <NextLink href={`/projets/${project.slug}`} className="border-b border-accent pb-0.5 text-[15px]">Lire l&apos;étude de cas →</NextLink>
        <div className="flex flex-wrap gap-4">
          {project.preuves.map((p) => (
            <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className="label text-text-secondary hover:text-text">{p.label} ↗</a>
          ))}
        </div>
      </div>
    </article>
  );
}
