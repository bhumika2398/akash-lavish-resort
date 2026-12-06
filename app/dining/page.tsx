import type { Metadata } from "next";
import { ReserveForm } from "@/components/dining/ReserveForm";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { stayPackage } from "@/data/package";

export const metadata: Metadata = { title: "Dining", description: "Meals at Akash Lavish Resort: welcome drink, breakfast, lunch, hi-tea and dinner are part of the stay package.", alternates: { canonical: "/dining" } };
const pictures = ["meal-thali", "food-biryani", "food-tikka"] as const;

export default function DiningPage() {
  return (
    <div>
      <PageHero image="mango-grove" eyebrow="Dining" title="Five times at the table." subtitle="Every meal of your stay is included, with vegetarian and non-vegetarian lunch and dinner." />
      <Section id="meals" title="From arrival to supper">
        <ol className="mx-auto max-w-2xl">{stayPackage.meals.map((m) => <li key={m.name} data-reveal="rise" className="flex items-baseline justify-between gap-4 border-b border-line py-5"><span className="font-display text-3xl">{m.name}</span><span className="text-muted">{m.note}</span></li>)}</ol>
        <ul className="mt-16 grid gap-6 md:grid-cols-3">{pictures.map((id, i) => <li key={id} data-reveal="arch" className={`relative aspect-[3/4] overflow-hidden rounded-t-full ${i === 1 ? "md:translate-y-10" : ""}`}><Photo id={id} sizes="(min-width:768px) 31vw, 92vw" /></li>)}</ul>
        <p className="mt-16 text-center text-sm text-muted">Representative photographs, not taken at the resort.</p>
      </Section>
      <Section id="reserve" title="Hold a table" intro="We reply to confirm. Nothing is charged here." tone="mist"><div className="mx-auto max-w-2xl"><ReserveForm /></div></Section>
    </div>
  );
}
