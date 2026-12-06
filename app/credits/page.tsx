import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import food from "@/data/food.json";
import outdoor from "@/data/outdoor.json";

export const metadata: Metadata = { title: "Photo credits", alternates: { canonical: "/credits" } };

export default function CreditsPage() {
  return (
    <div>
      <PageHero image="lake-pink" eyebrow="Credits" title="Photo credits." crumbs={[{ label: "Credits" }]} />
      <section className="wrap py-section">
        <p className="max-w-2xl text-muted">The food photographs and most activity photographs are representative and were not taken at the resort. They come from Wikimedia Commons and were resized, cropped on screen and lightly adjusted. All other photographs are of the resort.</p>
        <ul className="mt-6 border-t border-line">
          {[...Object.values(food), ...Object.values(outdoor)].map((f) => (
            <li key={f.src} className="border-b border-line py-4"><a href={f.page} className="font-medium underline underline-offset-4">{f.title}</a><span className="block text-muted">{f.author} · {f.licenceUrl ? <a href={f.licenceUrl} className="underline">{f.licence}</a> : f.licence}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
