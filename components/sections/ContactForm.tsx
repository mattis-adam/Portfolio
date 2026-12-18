"use client";
import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";
import { Button } from "@/components/ui/Button";

const field = "w-full rounded-sm border border-border bg-surface px-4 py-3 text-base text-text placeholder:text-text-tertiary focus:border-accent";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });

  if (state.status === "ok") {
    return <p role="status" className="text-success">Merci, ton message est bien parti. Je te réponds sous 48 h.</p>;
  }

  return (
    <form action={action} className="flex max-w-xl flex-col gap-5" noValidate>
      {(["nom", "email", "message"] as const).map((name) => (
        <div key={name} className="flex flex-col gap-2">
          <label htmlFor={name} className="label">{name === "nom" ? "Nom" : name === "email" ? "E-mail" : "Message"}</label>
          {name === "message" ? (
            <textarea id={name} name={name} rows={5} required className={field} aria-invalid={!!state.errors?.[name]} />
          ) : (
            <input id={name} name={name} type={name === "email" ? "email" : "text"} required className={field} aria-invalid={!!state.errors?.[name]} />
          )}
          {state.errors?.[name] && <p className="text-sm text-error">{state.errors[name]![0]}</p>}
        </div>
      ))}
      {/* Champ piège : invisible pour les humains, rempli par les robots */}
      <input type="text" name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Button type="submit" disabled={pending} className="self-start">{pending ? "Envoi…" : "Envoyer"}</Button>
    </form>
  );
}
