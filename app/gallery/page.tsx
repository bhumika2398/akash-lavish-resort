import type { Metadata } from "next";
import { GalleryExperience } from "@/components/gallery/GalleryExperience";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = { title: "Gallery", description: "Photographs and clips of the cottages, the A-frame glass house, the grounds and the lake at Akash Lavish Resort.", alternates: { canonical: "/gallery" } };

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ photo?: string }> }) {
  const { photo } = await searchParams;
  return (
    <div>
      <GalleryExperience shared={photo} />
      <CtaBand image="lake-pink" />
    </div>
  );
}
