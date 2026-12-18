import { getFeaturedProjects } from "@/lib/content";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Hero } from "@/components/sections/Hero";
import { Interlude } from "@/components/sections/Interlude";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Timeline } from "@/components/sections/Timeline";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { Reveal } from "@/components/motion/Reveal";

/** Accueil : un Server Component qui assemble des sections. */
export default async function Home() {
  const projets = await getFeaturedProjects();
  return (
    <>
      <Hero />
      <Interlude />
      <FeaturedProjects>
        {projets.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
      </FeaturedProjects>

      <section id="apropos" className="py-24 lg:py-40">
        <Container className="flex flex-wrap gap-16">
          <Reveal className="flex min-w-0 flex-[5_1_320px] flex-col gap-6">
            <SectionLabel index="02">À propos</SectionLabel>
            <h2 className="text-h2 font-medium">La rigueur d&apos;un ingénieur, le goût du détail.</h2>
          </Reveal>
          <div className="flex min-w-0 flex-[6_1_420px] flex-col gap-12">
            <p className="max-w-[60ch] text-body-lg text-text-secondary">
              [Deux ou trois phrases sur toi : ce qui t&apos;a amené au développement, ce que tu aimes construire, et ce que tu cherches maintenant.]
            </p>
            <Timeline />
            <SkillsGrid />
          </div>
        </Container>
      </section>

      <section id="contact" className="border-t border-border py-24 lg:py-40">
        <Container className="flex flex-col gap-10">
          <SectionLabel index="03">Contact</SectionLabel>
          <h2 className="text-[clamp(3rem,7vw,7rem)] leading-[0.98] font-medium tracking-[-0.04em]">Travaillons<br />ensemble.</h2>
          <div className="flex flex-wrap items-center gap-8">
            <a href={`mailto:${site.email}`} className="border-b border-accent pb-1 text-[clamp(1.25rem,2.4vw,2rem)]">{site.email}</a>
            <Button href={site.links.cv}>Télécharger le CV</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
