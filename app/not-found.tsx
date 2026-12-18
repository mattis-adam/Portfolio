import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col justify-center gap-8 pt-32">
      <p className="label">Erreur 404</p>
      <h1 className="text-h1 font-medium">Cette page n&apos;existe pas.</h1>
      <Button href="/" variant="outline" className="self-start">Retour à l&apos;accueil</Button>
    </Container>
  );
}
