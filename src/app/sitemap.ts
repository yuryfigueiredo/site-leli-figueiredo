import type { MetadataRoute } from "next";
import { isPreview, siteUrl } from "@/lib/site";
import { dossierProjects } from "@/lib/projects";

const SITE_LAST_MODIFIED = new Date("2026-12-30T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  // Só publica entradas com o domínio real e fora do modo prévia.
  if (!siteUrl || isPreview) return [];

  const obras = dossierProjects.map((project) => ({
    url: `${siteUrl}/obras/${project.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));

  return [
    { url: siteUrl, lastModified: SITE_LAST_MODIFIED, changeFrequency: "monthly", priority: 1 },
    ...obras,
  ];
}
