import NextLink from "next/link";
import { cn } from "@/lib/utils";

type Props = React.ComponentProps<typeof NextLink> & { external?: boolean };

/** Lien avec soulignement Champagne qui se dessine au survol. */
export function Link({ external, className, children, ...props }: Props) {
  return (
    <NextLink
      className={cn(
        "bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-(--duration-base) ease-(--ease-out) hover:bg-[length:100%_1px]",
        className,
      )}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    >
      {children}
      {external && <span aria-hidden> ↗</span>}
      {external && <span className="sr-only"> (nouvel onglet)</span>}
    </NextLink>
  );
}
