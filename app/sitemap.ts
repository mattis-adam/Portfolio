import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projets = await getProjects();
  return [
    ...["", "/projets", "/a-propos", "/contact"].map((p) => ({ url: `${site.url}${p}` })),
    ...projets.map((p) => ({ url: `${site.url}/projets/${p.slug}` })),
  ];
}
