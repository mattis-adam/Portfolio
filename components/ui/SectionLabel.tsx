/** Numérotation des sections : « 01 — PROJETS ». Signature du site. */
export function SectionLabel({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <p className="label">
      {index && <>{index} — </>}
      {children}
    </p>
  );
}
