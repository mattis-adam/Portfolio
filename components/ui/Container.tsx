import { cn } from "@/lib/utils";

/** Largeur max 1440 px et marges latérales. Racine de chaque section. */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-16 2xl:px-20", className)} {...props} />;
}
