import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProject, getProjects } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ArchitectureDiagram } from "@/components/sections/ArchitectureDiagram";

/** Une page par fichier MDX, générée au build. */
export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = await getProject(slug);
  return p ? { title: p.titre, description: p.resume } : {};
}

/** Composants disponibles dans les fichiers MDX. */
const mdxComponents = {
  h2: (props: React.ComponentProps<"h2">) => <h2 className="mt-20 border-t border-border pt-20 text-h2 font-medium" {...props} />,
  p: (props: React.ComponentProps<"p">) => <p className="mt-6 max-w-[65ch] text-text-secondary" {...props} />,
  ul: (props: React.ComponentProps<"ul">) => <ul className="mt-6 flex max-w-[65ch] list-disc flex-col gap-2 pl-5 text-text-secondary" {...props} />,
  table: (props: React.ComponentProps<"table">) => <div className="mt-6 overflow-x-auto"><table className="w-full border-collapse text-[15px]" {...props} /></div>,
  th: (props: React.ComponentProps<"th">) => <th className="label border-b border-border-strong py-3 pr-4 text-left" {...props} />,
  td: (props: React.ComponentProps<"td">) => <td className="border-b border-border py-4 pr-4 align-top text-text-secondary" {...props} />,
  ArchitectureDiagram,
};

export default async function ProjetPage(props: PageProps<"/projets/[slug]">) {
  const { slug } = await props.params;
  const p = await getProject(slug);
  if (!p) notFound();

  const meta = [
    { label: "Rôle", value: p.role },
    { label: "Durée", value: p.duree ?? "—" },
    { label: "Équipe", value: p.equipe ?? "—" },
    { label: "Stack", value: p.stack.join(" · ") },
  ];

  return (
    <Container className="pt-32 pb-24">
      <NextLink href="/projets" className="label hover:text-text">← Tous les projets</NextLink>
      <header className="flex flex-col gap-6 pt-12 pb-16">
        {p.confidentiel && <p className="label text-accent">Confidentiel — anonymisé</p>}
        <h1 className="text-[clamp(3rem,6vw,6rem)] leading-none font-medium tracking-[-0.04em]">{p.titre}</h1>
        <p className="max-w-[46ch] text-body-lg text-text-secondary">{p.resume}</p>
      </header>
      <dl className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {meta.map((m) => (
          <div key={m.label} className="flex flex-col gap-1.5 bg-bg p-5">
            <dt className="label">{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>
      <article className="max-w-4xl">
        <MDXRemote source={p.body} components={mdxComponents} />
      </article>
    </Container>
  );
}
