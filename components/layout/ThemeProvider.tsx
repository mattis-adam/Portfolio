"use client";
import { ThemeProvider as NextThemes } from "next-themes";

/** Thème piloté par data-theme sur <html>. Sombre par défaut, suit le système si demandé. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes attribute="data-theme" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}
