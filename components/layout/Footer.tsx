import NextLink from "next/link";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-wrap justify-between gap-4 py-8">
        <span className="label">© {site.year} {site.name}</span>
        <div className="flex flex-wrap gap-8">
          <a href={site.links.github} className="label hover:text-text" target="_blank" rel="noreferrer">GitHub</a>
          <a href={site.links.linkedin} className="label hover:text-text" target="_blank" rel="noreferrer">LinkedIn</a>
          <NextLink href="#top" className="label hover:text-text">Haut de page ↑</NextLink>
        </div>
      </Container>
    </footer>
  );
}
