import type { Metadata } from "next";
import { Rate, Stays } from "@/components/estate/Home";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Stay", description: "Mangalore-tiled brick cottages and an A-frame glass house at Akash Lavish Resort.", alternates: { canonical: "/stay" } };

export default function StayListing() {
  return (
    <div>
      <PageHero image="cottage-night" eyebrow="Stay" title="Stay the night." subtitle="Three brick cottages and one glass house." />
      <Stays />
      <Rate />
    </div>
  );
}
