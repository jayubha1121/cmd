import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = [
    "modules",
    "workflow",
    "views",
    "leave",
    "security",
    "faq",
    "contact",
  ];

  return [
    {
      url: "https://commandcenter.harichtech.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...sections.map((section) => ({
      url: `https://commandcenter.harichtech.com/${section}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
