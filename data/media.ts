/**
 * The media index. Every picture and film on the site comes from the resort's own folders in
 * media-originals; `npm run media` writes web copies to public/media.
 * A "missing" entry renders as a labelled placeholder until a real file exists.
 */
import food from "./food.json";
import generated from "./media.generated.json";
import outdoor from "./outdoor.json";

export type MediaCategory = "cottages" | "rooms" | "glassHouse" | "villa" | "activities" | "dining" | "views";
export const categoryNames: Record<MediaCategory, string> = { cottages: "Cottages", rooms: "Rooms", glassHouse: "Glass House", villa: "Villa", activities: "Activities", dining: "Dining", views: "Views" };

export interface SiteImage {
  /** null means no real media exists yet. */
  src: string | null;
  width: number; height: number; blur: string;
  orientation: "portrait" | "landscape";
  category: MediaCategory; alt: string; caption: string;
  /** True for licensed pictures that were not taken at the resort; they carry a notice and stay out of the gallery. */
  representative?: boolean;
  /** CSS object-position of the subject. */
  focal: string;
}

const files = generated as Record<string, { src: string; width: number; height: number; blur: string }>;

function photo(id: string, category: MediaCategory, caption: string, alt: string, focal = "50% 50%"): SiteImage {
  const f = files[id];
  return { src: f?.src ?? null, width: f?.width ?? 4, height: f?.height ?? 3, blur: f?.blur ?? "", orientation: f && f.height > f.width ? "portrait" : "landscape", category, alt, caption, focal };
}
const missing = (category: MediaCategory, caption: string): SiteImage => ({ src: null, width: 4, height: 3, blur: "", orientation: "landscape", category, caption, alt: `Photograph to come: ${caption}`, focal: "50% 50%" });

function plate(id: keyof typeof food, caption: string, alt: string, focal = "50% 50%"): SiteImage {
  const f = food[id];
  return { src: f.src, width: f.width, height: f.height, blur: f.blur, orientation: "landscape", category: "dining", alt, caption, focal, representative: true };
}

/** Licensed pictures of an activity or meal, not taken at the resort. */
function away(id: keyof typeof outdoor, category: MediaCategory, caption: string, alt: string, focal = "50% 50%"): SiteImage {
  const f = outdoor[id];
  return { src: f.src, width: f.width, height: f.height, blur: f.blur, orientation: f.height > f.width ? "portrait" : "landscape", category, alt, caption, focal, representative: true };
}

export const images = {
  "act-zipline": away("act-zipline", "activities", "Zip line", "A rider in a helmet waving while hanging from a zip line above green trees", "45% 40%"),
  "act-vine": away("act-vine", "activities", "Multi vine", "A person in a climbing harness crossing between lines beside a tree"),
  "act-burma": away("act-burma", "activities", "Burma bridge", "A boy in a red helmet beside a rope bridge in a green forest", "65% 40%"),
  "act-ladder": away("act-ladder", "activities", "Ladder walk", "A ladder of wooden rungs hanging among tree leaves"),
  "act-pool": away("act-pool", "activities", "Swimming pool", "A resort swimming pool with palm trees under a blue sky", "50% 65%"),
  "act-bonfire": away("act-bonfire", "activities", "Bonfire", "A bonfire of logs burning at night"),
  "act-cricket": away("act-cricket", "activities", "Cricket", "A cricket bat and batting gloves lying on grass"),
  "act-badminton": away("act-badminton", "activities", "Badminton", "A badminton racket with a white shuttlecock resting on it"),
  "act-volleyball": away("act-volleyball", "activities", "Volleyball", "Players jumping at the net during a volleyball game"),
  "act-throwball": away("act-throwball", "activities", "Throwball", "A yellow throwball in the foreground with players sitting behind it"),
  "meal-thali": away("meal-thali", "dining", "Lunch", "A South Indian meal with rice, curries and small bowls"),
  "meal-drink": away("meal-drink", "dining", "Welcome drink", "A glass held beside fresh citrus fruit"),
  "glass-hero": photo("glass-hero", "glassHouse", "The glass house", "The A-frame glass house with its dark tiled roof under mango branches, brick cottages behind", "52% 50%"),
  "food-dosa": plate("food-dosa", "Dosa and chutneys", "A crisp golden dosa served with small bowls of chutney and sambar"),
  "food-scallops": plate("food-scallops", "Plated course", "Seared scallops on asparagus, plated with silver cutlery"),
  "food-tikka": plate("food-tikka", "From the grill", "Charred paneer tikka with onion on a skewer"),
  "food-biryani": plate("food-biryani", "Biryani", "A generous serving of biryani topped with egg and herbs, with raita beside it"),
  "food-dessert": plate("food-dessert", "Dessert", "A caramel custard and a slice of tart on a ceramic plate"),
  "cottage-night": photo("cottage-night", "cottages", "A cottage after dark", "A brick cottage with a tiled roof lit warmly under a deep blue evening sky", "50% 60%"),
  "cottage-day": photo("cottage-day", "cottages", "Cottage under the mango trees", "A red brick cottage with a tiled roof behind a young tree"),
  "cottage-wide": photo("cottage-wide", "rooms", "Cottage room", "A cottage room with brick walls, an open tiled roof, a bed and a round table", "50% 55%"),
  "cottage-room": photo("cottage-room", "rooms", "Room and table", "A round wooden table and a made bed beneath the exposed roof of a cottage", "50% 60%"),
  "cottage-fan": photo("cottage-fan", "rooms", "Bed under the tiles", "A white bed against a brick wall with the tiled roof and ceiling fan above", "50% 55%"),
  "cottage-corner": photo("cottage-corner", "rooms", "From the doorway", "The cottage interior seen from the doorway, bed on the right and table beyond", "50% 55%"),
  "cottage-bed": photo("cottage-bed", "rooms", "The bed", "A double bed with white linen in a brick-walled cottage corner", "50% 65%"),
  "cottage-table": photo("cottage-table", "rooms", "Table for two", "A round wooden table with two chairs on a marble-patterned floor", "50% 62%"),
  "glass-front": photo("glass-front", "glassHouse", "The A-frame, front", "The glass-fronted A-frame house with stone steps and palms behind", "50% 45%"),
  "glass-side": photo("glass-side", "glassHouse", "The A-frame among cottages", "The dark pitched roof of the A-frame house with cottages in a row behind it"),
  "glass-far": photo("glass-far", "glassHouse", "Across the garden", "The A-frame house seen between coconut palms at the end of the garden", "55% 55%"),
  "glass-interior": photo("glass-interior", "glassHouse", "Inside the A-frame", "The ground floor of the A-frame with a bed, a steel stair and a loft above", "50% 55%"),
  "glass-bed": photo("glass-bed", "glassHouse", "The lower bed", "A white bed set against a yellow wall beneath the loft", "45% 60%"),
  "glass-loft": photo("glass-loft", "glassHouse", "Stair and table", "The loft stair, dining table and yellow wall inside the A-frame"),
  "glass-table": photo("glass-table", "glassHouse", "The table and stair", "A wooden dining table with the stair rising to the loft", "50% 55%"),
  "glass-window": photo("glass-window", "glassHouse", "The loft window", "A loft mattress facing a triangular window full of garden", "50% 60%"),
  "glass-bath": photo("glass-bath", "glassHouse", "Glass house bathroom", "The bathroom under the sloping wall of the A-frame"),
  "path-aframe": photo("path-aframe", "views", "The path to the cottages", "A red earth path leading past the A-frame house to a line of cottages"),
  "path-grove": photo("path-grove", "views", "Morning on the grounds", "A red earth track between mango trees and palms"),
  court: photo("court", "activities", "The open court", "A paved court under mango trees with a light steel frame"),
  "rope-course": photo("rope-course", "activities", "Rope bridge", "A hanging rope bridge of wooden steps strung between palms", "50% 55%"),
  "stone-steps": photo("stone-steps", "views", "Stone steps", "Wide stone steps climbing beside a leaning palm"),
  "lake-dusk": photo("lake-dusk", "views", "The lake at dusk", "Still water with a long hill beyond and palm fronds overhead at dusk"),
  "lake-evening": photo("lake-evening", "views", "Evening on the water", "The lake in soft evening light framed by palm leaves"),
  "lake-gold": photo("lake-gold", "views", "Gold water", "A boat on golden water below a wooded ridge at sunset", "50% 45%"),
  "lake-pink": photo("lake-pink", "views", "Last light", "A pink evening sky over the dark ridge and the lake"),
  "lake-palms": photo("lake-palms", "views", "Palms against the lake", "Palm trunks in silhouette against bright water"),
  "mango-grove": photo("mango-grove", "views", "Mango orchard", "Rows of mango trees over short green grass", "50% 40%"),
  "orchard-wide": photo("orchard-wide", "views", "Under the canopy", "A wide view beneath the branches of the mango orchard"),
  "coconut-grove": photo("coconut-grove", "views", "Coconut palms", "Tall coconut palms leaning over red soil"),
  "villa-missing": missing("villa", "The villa"),
  "dining-missing": missing("dining", "The restaurant and food"),
  "water-sports-missing": missing("activities", "Water sports"),
  "indoor-games-missing": missing("activities", "Indoor games"),
  "rain-dance-missing": missing("activities", "Rain dance"),
  "zipline-missing": missing("activities", "Zipline"),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export type VideoKey = "hero" | "lake" | "glasshouse" | "grounds";
export const videos: Record<VideoKey, { poster: ImageKey | string; alt: string }> = {
  hero: { poster: "/media/posters/hero.jpg", alt: "The lake at dusk, the A-frame house and the grounds of the resort" },
  lake: { poster: "/media/posters/lake.jpg", alt: "The lake and hills at dusk" },
  glasshouse: { poster: "/media/posters/glasshouse.jpg", alt: "The A-frame glass house seen across the garden" },
  grounds: { poster: "/media/posters/grounds.jpg", alt: "Palms, the rope bridge and the mango orchard" },
};

/** Real photographs only, for the gallery. */
export const galleryItems = (Object.keys(images) as ImageKey[]).filter((k) => images[k].src && !(images[k] as SiteImage).representative);
