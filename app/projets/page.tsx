import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectCard } from "@/components/sections/ProjectCard";

export const metadata: Metadata = { title: "Projets" };

/** Tous les projets. TODO : filtre par techno stocké dans l'URL (?stack=react). */
export default async function ProjetsPage() {
  const projets = await getProjects();
  return (
    <Container className="flex flex-col gap-16 pt-40 pb-24">
      <div className="flex flex-col gap-6">
        <SectionLabel>Projets</SectionLabel>
        <h1 className="text-h1 font-medium">Applications métier, API et contributions.</h1>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projets.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
      </div>
    </Container>
  );
}
