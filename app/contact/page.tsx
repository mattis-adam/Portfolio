import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container className="flex flex-wrap gap-16 pt-40 pb-24">
      <div className="flex min-w-0 flex-[5_1_320px] flex-col gap-6">
        <SectionLabel>Contact</SectionLabel>
        <h1 className="text-h1 font-medium">Travaillons ensemble.</h1>
        <p className="text-text-secondary">Ou directement : <a href={`mailto:${site.email}`} className="text-text underline decoration-accent underline-offset-4">{site.email}</a></p>
      </div>
      <div className="min-w-0 flex-[6_1_420px]">
        <ContactForm />
      </div>
    </Container>
  );
}
