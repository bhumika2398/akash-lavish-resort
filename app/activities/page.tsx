import type { Metadata } from "next";
import { OneDay, Rate } from "@/components/estate/Home";
import { Pastimes } from "@/components/estate/Pastimes";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Activities", description: "Zip line, rope course, swimming pool, rain dance, outdoor games and bonfire evenings at Akash Lavish Resort, Channapatna.", alternates: { canonical: "/activities" } };

export default function ActivitiesPage() {
  return (
    <div>
      <PageHero image="lake-palms" video="grounds" eyebrow="Activities" title="Out among the palms." subtitle="Rope, water, games and a fire to finish." />
      <Pastimes title="Pick your day" />
      <OneDay />
      <Rate />
    </div>
  );
}
