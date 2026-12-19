import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const work = projects.map((p) => ({
    url: `${site.url}${p.path}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    images: [`${site.url}/images/projects/${p.folder}/cover.jpg`],
  }));
  return [...pages, ...work];
}
