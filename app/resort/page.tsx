import type { Metadata } from "next";
import { Doorway, Place } from "@/components/estate/Home";
import { CtaBand } from "@/components/ui/CtaBand";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { fullAddress } from "@/data/site";

export const metadata: Metadata = { title: "The Resort", description: "Brick cottages, an A-frame glass house and an orchard beside the water near Kanva Dam, Channapatna.", alternates: { canonical: "/resort" } };

export default function ResortPage() {
  return (
    <div>
      <PageHero image="path-aframe" eyebrow="The Resort" title="Made for slower days." subtitle="Akash means sky. Here you get a great deal of it." />
      <Place />
      <Doorway />
      <Section id="finding" title="Finding us" intro={fullAddress()}><MapEmbed className="mx-auto aspect-[4/3] max-w-5xl md:aspect-[2/1]" /></Section>
      <CtaBand image="lake-gold" />
    </div>
  );
}
