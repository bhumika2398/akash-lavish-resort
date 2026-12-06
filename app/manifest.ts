import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return { name: site.name, short_name: "Akash Lavish", start_url: "/", display: "browser", background_color: "#1f2b1c", theme_color: "#1f2b1c", icons: [{ src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" }] };
}
