import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { treatments } from "@/content/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/treatments", "/team", "/clinic-technology", "/contact", "/book", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...treatments.map((t) => ({ url: `${site.url}/treatments/${t.slug}`, priority: 0.8 })),
  ];
}
