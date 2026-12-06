import type { ImageKey } from "./media";

export type StayType = "Cottage" | "Glasshouse" | "Villa";
export type Amenity = "bath" | "linen" | "dining" | "glass" | "curtain" | "living" | "fan" | "ac" | "loft" | "table" | "roof" | "garden";

export const amenityNames: Record<Amenity, string> = {
  bath: "Attached bathroom", linen: "Fresh linen", dining: "In-house dining", glass: "Glazed gable front", curtain: "Curtains", living: "Living area",
  fan: "Ceiling fan", ac: "Air conditioner", loft: "Loft sleeping space", table: "Table and chairs", roof: "Open tiled roof", garden: "Garden setting",
};

export interface Room {
  slug: string; name: string; kind: StayType; units: string; summary: string; description: string[];
  /** Fill these in. null or "" shows as [CONFIRM]. */
  priceFrom: number | null; maxGuests: number | null; size: string; bed: string; view: string;
  /** Confirm against the actual rooms. */
  amenities: Amenity[];
  inclusions: string[];
  cover: ImageKey; gallery: ImageKey[];
}

const inclusions = ["Accommodation", "Breakfast [CONFIRM]", "Drinking water", "Use of common grounds"];

export const rooms: Room[] = [
  {
    slug: "mangalore-cottages", name: "Mangalore Cottages", kind: "Cottage", units: "3 cottages",
    summary: "Brick walls, an open tiled roof you can see from bed, and mango trees outside the door.",
    description: ["Each cottage is built of red brick under a pitched tile roof. Inside, the roof stays open: look up and you see the underside of every tile on its steel frame.", "There is a double bed with white linen, a round wooden table with two chairs, curtained windows and a ceiling fan."],
    priceFrom: null, maxGuests: null, size: "", bed: "Double bed [CONFIRM]", view: "Garden and orchard [CONFIRM]",
    amenities: ["roof", "fan", "table", "linen", "curtain", "garden", "dining"], inclusions,
    cover: "cottage-night", gallery: ["cottage-night", "cottage-wide", "cottage-room", "cottage-fan", "cottage-corner", "cottage-bed", "cottage-table", "cottage-day"],
  },
  {
    slug: "the-glasshouse", name: "The Glass House", kind: "Glasshouse", units: "1 only",
    summary: "A steep A-frame with a glazed front, a bed below and a loft that looks into the trees.",
    description: ["The glass house is an A-frame: two long roof planes meeting overhead, with glass filling the gable. Stone steps lead up to the door from the garden.", "A steel stair climbs to the loft, where a mattress faces a triangular window. Downstairs there is a bed, a dining table and the bathroom."],
    priceFrom: null, maxGuests: null, size: "", bed: "Bed and loft mattress [CONFIRM]", view: "Garden [CONFIRM]",
    amenities: ["glass", "loft", "ac", "bath", "table", "linen", "curtain", "dining"], inclusions,
    cover: "glass-hero", gallery: ["glass-front", "glass-interior", "glass-bed", "glass-loft", "glass-table", "glass-window", "glass-side", "glass-far", "glass-bath"],
  },
];

export const houseRules = ["Valid photo ID for every adult at check-in", "Quiet hours: [CONFIRM]", "Smoking: [CONFIRM]", "Pets: [CONFIRM]", "Outside visitors: [CONFIRM]"];
export const cancellationPolicy = "[CONFIRM] notice period, refund percentage and how date changes are handled. Terms are shared with your booking confirmation.";

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug)!;
export const findRoom = (slug: string) => rooms.find((r) => r.slug === slug);
export const formatPrice = (p: number | null) => (p === null ? "₹ [CONFIRM]" : `₹${p.toLocaleString("en-IN")}`);

/** The five places to stay. */
export const units: { name: string; slug: string; image: ImageKey; hover: ImageKey }[] = [
  { name: "Cottage I", slug: "mangalore-cottages", image: "cottage-night", hover: "cottage-bed" },
  { name: "Cottage II", slug: "mangalore-cottages", image: "cottage-wide", hover: "cottage-fan" },
  { name: "Cottage III", slug: "mangalore-cottages", image: "cottage-day", hover: "cottage-table" },
  { name: "The Glass House", slug: "the-glasshouse", image: "glass-front", hover: "glass-interior" },
];
