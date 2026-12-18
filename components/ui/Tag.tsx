import { cn } from "@/lib/utils";

/** Libellé mono encadré : techno, année… */
export function Tag({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("label rounded-sm border border-border px-2.5 py-1 text-text-secondary", className)} {...props} />;
}
