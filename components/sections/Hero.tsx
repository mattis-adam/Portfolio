import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";

export function Hero() {
  const infos = [
    { label: "Based at", value: `${site.city}, ${site.country}` },
    { label: "Stack", value: "C#· Blazor · .Net" },
    { label: "Availability", value: `${site.availability}` },
  ];
  return (
    <section id="top" className="pt-32 pb-16 lg:pt-44">
      <Container>
        <div className="flex max-w-4xl flex-col gap-8">
          <p className="label">Portfolio — {site.year}</p>
          <SplitHeading className="text-display font-medium">
            Mattis <span className="text-text-tertiary">Lefranc-Adam</span>
          </SplitHeading>
          <p className="max-w-[34ch] text-body-lg text-text-secondary">{site.tagline}</p>
          <div className="flex flex-wrap gap-4">
            <Button href="/projets">Voir les projets</Button>
            <Button href="/contact" variant="outline">Me contacter</Button>
          </div>
        </div>
        <dl className="mt-24 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-3">
          {infos.map((i) => (
            <div key={i.label} className="flex flex-col gap-2">
              <dt className="label">{i.label}</dt>
              <dd>{i.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
