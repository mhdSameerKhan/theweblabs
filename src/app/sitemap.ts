import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    "/portfolio",
    ...projects.map((project) => `/portfolio/${project.slug}`),
    "/contact",
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
