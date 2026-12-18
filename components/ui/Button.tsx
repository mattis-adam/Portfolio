import NextLink from "next/link";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "text";

const styles: Record<Variant, string> = {
  solid: "bg-accent text-bg hover:opacity-90",
  outline: "border border-border-strong text-text hover:border-text",
  text: "text-text underline decoration-accent underline-offset-4",
};

const base =
  "inline-flex min-h-12 items-center justify-center rounded-sm px-7 text-[15px] font-medium transition-[opacity,border-color] duration-(--duration-fast)";

type Props = { variant?: Variant; href?: string } & React.ComponentProps<"button">;

/** Bouton : lien si `href` est fourni, sinon <button>. */
export function Button({ variant = "solid", href, className, children, ...props }: Props) {
  const classes = cn(base, styles[variant], className);
  if (href) {
    return (
      <NextLink href={href} className={classes}>
        {children}
      </NextLink>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
