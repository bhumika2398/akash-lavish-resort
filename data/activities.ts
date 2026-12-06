import type { ImageKey } from "./media";

export type ActivityGroup = "adventure" | "water" | "outdoor" | "evenings";
export const groups: { id: ActivityGroup; title: string; line: string }[] = [
  { id: "adventure", title: "Adventure", line: "Six ways to leave the ground." },
  { id: "water", title: "Water fun", line: "The pool by day, rain dance when the music starts." },
  { id: "outdoor", title: "Outdoor games", line: "Pick two teams and a patch of grass." },
  { id: "evenings", title: "Evenings", line: "Fire, the lake and nowhere to be." },
];

export interface Activity {
  slug: string; title: string; note: string; group: ActivityGroup;
  /** null renders as a typographic card until a photograph exists. */
  image: ImageKey | null;
}

export const activities: Activity[] = [
  { group: "adventure", slug: "zip-line", title: "Zip line", image: "act-zipline", note: "Clip in, step off and ride the wire." },
  { group: "adventure", slug: "multi-vine", title: "Multi vine", image: "act-vine", note: "Cross from one hanging line to the next." },
  { group: "adventure", slug: "burma-bridge", title: "Burma bridge", image: "act-burma", note: "One narrow footway and a rope in each hand." },
  { group: "adventure", slug: "ladder-walk", title: "Ladder walk", image: "act-ladder", note: "Rung by rung, with air in between." },
  { group: "adventure", slug: "hanging-bridge", title: "Hanging bridge", image: "rope-course", note: "Wooden steps hung on ropes between our palms." },
  { group: "adventure", slug: "high-beam", title: "High beam", image: null, note: "A single beam, raised. Eyes forward." },
  { group: "water", slug: "swimming-pool", title: "Swimming pool", image: "act-pool", note: "Cool off between one activity and the next." },
  { group: "water", slug: "rain-dance", title: "Rain dance", image: null, note: "Music up, water on, shoes off." },
  { group: "outdoor", slug: "cricket", title: "Cricket", image: "act-cricket", note: "A friendly innings before lunch." },
  { group: "outdoor", slug: "badminton", title: "Badminton", image: "act-badminton", note: "Rackets and shuttles under the trees." },
  { group: "outdoor", slug: "volleyball", title: "Volleyball", image: "act-volleyball", note: "String the net and call your side." },
  { group: "outdoor", slug: "throwball", title: "Throwball", image: "act-throwball", note: "Easy to learn, loud to play." },
  { group: "evenings", slug: "bonfire", title: "Bonfire", image: "act-bonfire", note: "Woodsmoke and long conversations." },
  { group: "evenings", slug: "lake-evening", title: "Evenings by the water", image: "lake-dusk", note: "The long hill darkens and the water holds the last light." },
];
