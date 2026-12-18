/**
 * Lecture et validation des études de cas (content/projets/*.mdx).
 * Zod vérifie l'en-tête de chaque fichier : un champ manquant fait échouer le build,
 * au lieu de publier une fiche incomplète.
 */
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projets");

export const projectSchema = z.object({
  titre: z.string(),
  resume: z.string(),
  annee: z.number().int(),
  ordre: z.number().int(),
  phare: z.boolean().default(false),
  confidentiel: z.boolean().default(false),
  contexte: z.string(), // ex. « Application interne — PME du secteur santé »
  role: z.string(),
  duree: z.string().optional(),
  equipe: z.string().optional(),
  stack: z.array(z.string()).min(1),
  architecture: z.array(z.string()).min(2), // boîtes du mini-schéma, dans l'ordre
  chiffre: z.object({ valeur: z.string(), libelle: z.string() }),
  preuves: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
});

export type ProjectMeta = z.infer<typeof projectSchema>;
export type Project = ProjectMeta & { slug: string; body: string };

export async function getProjects(): Promise<Project[]> {
  "use cache"; // le contenu ne change qu'au build : on met la lecture en cache
  const files = (await fs.readdir(PROJECTS_DIR)).filter((f) => f.endsWith(".mdx"));
  const projects = await Promise.all(
    files.map(async (file) => {
      const raw = await fs.readFile(path.join(PROJECTS_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const parsed = projectSchema.safeParse(data);
      if (!parsed.success) {
        throw new Error(`Fiche invalide : ${file}\n${z.prettifyError(parsed.error)}`);
      }
      return { ...parsed.data, slug: file.replace(/\.mdx$/, ""), body: content };
    }),
  );
  return projects.sort((a, b) => a.ordre - b.ordre);
}

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

export async function getFeaturedProjects() {
  return (await getProjects()).filter((p) => p.phare).slice(0, 3);
}
