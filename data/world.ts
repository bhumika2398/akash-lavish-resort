import type { ImageKey } from "./media";

export interface Hotspot {
  id: string; name: string; note: string; href: string; cta: string; photos: ImageKey[];
  /** Position on the ground plane of the model (x east, z south). Illustrative, not surveyed. */
  at: [number, number];
}

export const hotspots: Hotspot[] = [
  { id: "cottages", name: "Mangalore Cottages", note: "Three brick cottages under tiled roofs.", href: "/stay/mangalore-cottages", cta: "View stay", at: [-5, 0.5], photos: ["cottage-night", "cottage-wide", "cottage-day"] },
  { id: "glass", name: "The Glass House", note: "The A-frame, with a loft behind the glass.", href: "/stay/the-glasshouse", cta: "View stay", at: [0, -2], photos: ["glass-front", "glass-interior", "glass-window"] },
  { id: "villa", name: "The Villa", note: "For families and groups. Photographs to come.", href: "/stay/the-villa", cta: "View stay", at: [5, -0.5], photos: ["villa-missing"] },
  { id: "restaurant", name: "Restaurant", note: "In-house dining. Photographs to come.", href: "/dining", cta: "See dining", at: [3.5, 3.5], photos: ["dining-missing"] },
  { id: "activities", name: "Activities", note: "Rope bridge, court and the water's edge.", href: "/activities", cta: "See activities", at: [-2, 4], photos: ["rope-course", "court", "lake-dusk"] },
];
