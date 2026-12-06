import type { MetadataRoute } from "next";
import { rooms } from "@/data/rooms";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/resort", "/stay", "/dining", "/activities", "/gallery", "/contact", ...rooms.map((r) => `/stay/${r.slug}`), "/credits", "/privacy", "/terms"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p ? 0.7 : 1 }));
}
