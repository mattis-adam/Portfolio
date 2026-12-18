import { cn } from "@/lib/utils";

/** Grille 4 / 8 / 12 colonnes. Place les enfants avec col-span-* / col-start-*. */
export function Grid({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 lg:grid-cols-12 2xl:gap-8", className)} {...props} />;
}
