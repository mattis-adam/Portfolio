import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Timeline } from "@/components/sections/Timeline";
import { SkillsGrid } from "@/components/sections/SkillsGrid";

export const metadata: Metadata = { title: "À propos" };

export default function AProposPage() {
  return (
    <Container className="flex flex-col gap-16 pt-40 pb-24">
      <div className="flex flex-col gap-6">
        <SectionLabel>À propos</SectionLabel>
        <h1 className="text-h1 font-medium">[Ton parcours en une phrase.]</h1>
        <p className="max-w-[60ch] text-body-lg text-text-secondary">[Qui tu es, ce que tu aimes construire, tes valeurs de travail.]</p>
      </div>
      <Timeline />
      <SkillsGrid />
    </Container>
  );
}
