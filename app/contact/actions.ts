"use server";
import { z } from "zod";

const schema = z.object({
  nom: z.string().trim().min(2, "Ton nom est trop court."),
  email: z.email("Adresse e-mail invalide."),
  message: z.string().trim().min(10, "Ton message est trop court."),
  site: z.string().max(0), // champ piège anti-spam : doit rester vide
});

export type ContactState = { status: "idle" | "ok" | "error"; errors?: Record<string, string[] | undefined> };

/** Server Action : validée côté serveur, même si le navigateur a déjà vérifié. */
export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", errors: z.flattenError(parsed.error).fieldErrors };
  }
  // TODO : envoyer l'e-mail (service transactionnel ou ta propre API).
  // Les clés vont dans .env.local, jamais dans le code.
  console.info("Nouveau message de", parsed.data.email);
  return { status: "ok" };
}
