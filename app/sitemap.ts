import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: "https://codexhammer.github.io/",
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: "https://codexhammer.github.io/CV.pdf",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
