/** Everything the gallery shows: the resort's own photographs and clips, nothing representative. */
import clips from "./clips.generated.json";
import { galleryItems, images, type ImageKey, type MediaCategory } from "./media";

export interface Shot {
  id: string; type: "photo" | "video"; category: MediaCategory; caption: string; alt: string;
  /** Still picture: the photograph, or the clip's poster. */
  still: string; width: number; height: number; blur: string; focal: string;
  preview?: string; film?: string;
}

const photos: Shot[] = galleryItems.map((id: ImageKey) => {
  const i = images[id];
  return { id, type: "photo", category: i.category, caption: i.caption, alt: i.alt, still: i.src!, width: i.width, height: i.height, blur: i.blur, focal: i.focal };
});
const films: Shot[] = clips.map((c) => ({ id: c.id, type: "video", category: c.category as MediaCategory, caption: c.caption, alt: `Video: ${c.caption}`, still: c.poster, width: c.width, height: c.height, blur: c.blur, focal: "50% 50%", preview: c.preview, film: c.src }));

/** Photographs and clips woven together so that neighbours differ. */
export const shots: Shot[] = (() => {
  const order = ["lake-dusk", "glass-front", "cottage-night", "v-lake-gold", "path-aframe", "cottage-bed", "v-glass-path", "rope-course", "mango-grove", "v-orchard-sky", "glass-window", "lake-pink"];
  const all = [...photos, ...films];
  const lead = order.map((id) => all.find((s) => s.id === id)).filter((s): s is Shot => Boolean(s));
  const rest = all.filter((s) => !order.includes(s.id));
  const p = rest.filter((s) => s.type === "photo"), v = rest.filter((s) => s.type === "video");
  const mixed: Shot[] = [];
  while (p.length || v.length) mixed.push(...p.splice(0, 2), ...v.splice(0, 1));
  return [...lead, ...mixed];
})();

export const galleryTabs = [
  { id: "all", label: "All" }, { id: "cottages", label: "Cottages" }, { id: "rooms", label: "Rooms" }, { id: "glassHouse", label: "Glass House" },
  { id: "activities", label: "Activities" }, { id: "dining", label: "Dining" }, { id: "views", label: "Views" }, { id: "videos", label: "Videos" },
] as const;
export type TabId = (typeof galleryTabs)[number]["id"];
export const shotsFor = (tab: TabId) => (tab === "all" ? shots : tab === "videos" ? shots.filter((s) => s.type === "video") : shots.filter((s) => s.category === tab));

export const categoryLabel: Record<MediaCategory, string> = { cottages: "The Cottages", rooms: "The Rooms", glassHouse: "The Glass House", villa: "The Villa", activities: "Activities", dining: "Dining", views: "The Views" };
export const stayLink: Partial<Record<MediaCategory, { href: string; label: string }>> = {
  cottages: { href: "/stay/mangalore-cottages", label: "View this stay" }, rooms: { href: "/stay/mangalore-cottages", label: "View this stay" },
  glassHouse: { href: "/stay/the-glasshouse", label: "View this stay" }, villa: { href: "/stay/the-villa", label: "View this stay" },
  activities: { href: "/activities", label: "See activities" }, views: { href: "/stay", label: "See the stays" },
};
export const pad = (n: number) => String(n).padStart(2, "0");
export const frameCredit = (s: Shot, n: number) => `Frame ${pad(n)} / ${categoryLabel[s.category]}, ${s.caption}`;
