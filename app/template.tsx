import { PageTransition } from "@/components/motion/PageTransition";

/** Recréé à chaque navigation : c'est ici que se joue la transition d'entrée. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
