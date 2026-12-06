/**
 * Single source of truth for brand content.
 * A null or empty value shows on the site as [CONFIRM]. Nothing is invented.
 */
export const CONFIRM = "[CONFIRM]";
export interface Review { author: string; rating: 1 | 2 | 3 | 4 | 5; text: string; when: string }

const env = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: process.env.NEXT_PUBLIC_PHONE || "+91 98864 21299",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || "919886421299").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_EMAIL || "Akashlavishresort@gmail.com",
};

interface SiteContent {
  name: string; tagline: string; description: string; url: string;
  contact: { phone: string; whatsapp: string; email: string; whatsappMessage: string };
  address: { street: string; locality: string; region: string; postalCode: string; country: string };
  geo: { lat: number; lng: number } | null;
  mapQuery: string;
  rating: { value: number; count: number } | null;
  reviews: Review[];
  googleReviewsUrl: string;
  establishedYear: number | null;
  guestsHosted: number | null;
  timings: { checkIn: string; checkOut: string; reception: string; breakfast: string; lunch: string; dinner: string };
  distances: { airport: string; city: string; rail: string };
  nearby: { name: string; distance: string }[];
  social: { instagram: string; facebook: string; youtube: string };
}

export const site: SiteContent = {
  name: "Akash Lavish Resort",
  tagline: "Stay. Explore. Experience.",
  description: "Mangalore-tiled brick cottages, an A-frame glass house and a villa among mango and coconut trees, with an in-house restaurant.",
  url: env.url,
  contact: { phone: env.phone, whatsapp: env.whatsapp, email: env.email, whatsappMessage: "Hello Akash Lavish Resort, I would like to know about availability for a stay." },
  address: { street: "Near Kannamangala Village, Kanva Dam", locality: "Channapatna", region: "Karnataka", postalCode: "562160", country: "IN" },
  geo: null,
  mapQuery: "Akash Lavish Resort, Kannamangala, Kanva Dam, Channapatna 562160",
  rating: null,
  reviews: [], // paste real Google reviews only
  googleReviewsUrl: "",
  establishedYear: null,
  guestsHosted: null,
  timings: { checkIn: "", checkOut: "", reception: "", breakfast: "", lunch: "", dinner: "" },
  distances: { airport: "", city: "", rail: "" },
  nearby: [
    { name: "[CONFIRM] Nearby attraction one", distance: "" },
    { name: "[CONFIRM] Nearby attraction two", distance: "" },
    { name: "[CONFIRM] Nearby attraction three", distance: "" },
  ],
  social: { instagram: "", facebook: "", youtube: "" },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Resort", href: "/resort" },
  { label: "Stay", href: "/stay" },
  { label: "Dining", href: "/dining" },
  { label: "Activities", href: "/activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const reasons = [
  { title: "Only five stays", text: "Three cottages, one glass house and one villa. The grounds never feel crowded." },
  { title: "Water at dusk", text: "Open water with a long hill behind it, framed by palm fronds as the light goes." },
  { title: "Orchard grounds", text: "Mango and coconut trees, red earth paths and a rope bridge strung between the palms." },
  { title: "Direct booking", text: "You write to the people who run the place, by form, phone or WhatsApp." },
];

/** Proposed packages. Confirm what is really offered, then set the price. */
export const offers = [
  { title: "The weekend", nights: "2 nights", includes: ["Cottage or glass house", "Breakfast [CONFIRM]", "One bonfire evening [CONFIRM]"], price: null as number | null },
  { title: "Family villa", nights: "2 nights", includes: ["The villa", "All meals [CONFIRM]", "Late check-out [CONFIRM]"], price: null as number | null },
  { title: "Long lunch", nights: "Day visit [CONFIRM]", includes: ["Set lunch", "Use of grounds [CONFIRM]", "Advance booking"], price: null as number | null },
];

export const faqs: { q: string; a: string }[] = [
  { q: "How do I book?", a: "Send your dates through the booking bar, the contact form or WhatsApp. A booking is confirmed only when we reply in writing." },
  { q: "What are the check-in and check-out times?", a: "Check-in [CONFIRM]. Check-out [CONFIRM]. Ask us if you need an early arrival." },
  { q: "Is an advance payment needed?", a: "[CONFIRM] advance amount and accepted payment methods." },
  { q: "What is the cancellation policy?", a: "[CONFIRM] notice period and refund terms. These are shared with your booking confirmation." },
  { q: "Is food available at the resort?", a: "Yes. We have an in-house restaurant. Meal timings are [CONFIRM]." },
  { q: "Are children welcome?", a: "[CONFIRM] child policy and any charge for extra beds." },
  { q: "Can I bring a pet?", a: "[CONFIRM] pet policy." },
  { q: "Is there parking?", a: "[CONFIRM] parking availability and capacity." },
  { q: "Do you host events or weddings?", a: "[CONFIRM]. Send an enquiry with your date and guest count and we will tell you what is possible." },
  { q: "Is there Wi-Fi and mobile signal?", a: "[CONFIRM] Wi-Fi coverage and which networks work well on the property." },
];

export const facilities = [
  { name: "Three Mangalore-tiled cottages", note: "Confirmed" },
  { name: "A-frame glass house", note: "Confirmed" },
  { name: "Open court under the trees", note: "Confirmed" },
  { name: "Rope bridge course", note: "Confirmed" },
  { name: "In-house restaurant", note: "Confirmed" },
  { name: "Villa", note: CONFIRM },
  { name: "Swimming pool and rain dance", note: "Confirmed" },
  { name: "Bonfire evenings", note: "Confirmed" },
  { name: "Zip line and rope activities", note: "Confirmed" },
  { name: "Parking", note: CONFIRM },
  { name: "Wi-Fi", note: CONFIRM },
  { name: "Power backup", note: CONFIRM },
];

/** A suggested shape for a day. Confirm the times. */
export const day = [
  { time: "Early", title: "Walk before the heat", text: "Out while the leaves are still wet." },
  { time: "Morning", title: "Breakfast", text: "Something hot from the kitchen and coffee that is not hurried." },
  { time: "Midday", title: "Lunch and shade", text: "A long table, then a book or a nap." },
  { time: "Afternoon", title: "Water and grounds", text: "The rope bridge, a game on the court [CONFIRM] or a slow turn through the orchard." },
  { time: "Evening", title: "Fire and supper", text: "Woodsmoke, something off the coals and the sky coming out." },
];

export const sourcing = [
  { title: "Clay roofs", text: "Mangalore tiles are fired clay. They let heat rise out and can be replaced one at a time." },
  { title: "Local produce", text: "[CONFIRM] what is bought from nearby farms and markets." },
  { title: "Water", text: "[CONFIRM] rainwater harvesting or reuse." },
  { title: "Waste and power", text: "[CONFIRM] composting, plastic reduction or solar." },
];

export const fullAddress = () => {
  const a = site.address;
  const parts = [a.street, a.locality, a.region, a.postalCode].filter(Boolean);
  return parts.length ? parts.join(", ") : `${CONFIRM} full address`;
};
