import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookButton } from "@/components/estate/Book";
import { Rate } from "@/components/estate/Home";
import { AmenityGrid } from "@/components/stay/AmenityGrid";
import { GalleryGrid } from "@/components/ui/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { findRoom, rooms } from "@/data/rooms";
import { images } from "@/data/media";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => rooms.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const room = findRoom((await params).slug);
  if (!room) return {};
  return { title: room.name, description: room.summary, alternates: { canonical: `/stay/${room.slug}` }, openGraph: { title: room.name, description: room.summary, images: [images[room.cover].src ?? "/brand/og.jpg"] } };
}

export default async function StayPage({ params }: Props) {
  const room = findRoom((await params).slug);
  if (!room) notFound();
  const other = rooms.find((r) => r.slug !== room.slug)!;
  return (
    <div>
      <PageHero image={room.cover} eyebrow="Stay" title={room.name} subtitle={room.summary}><BookButton /></PageHero>
      <section aria-label="About this stay" className="wrap py-[clamp(5rem,13vh,9rem)] text-center">
        <div data-reveal="rise" className="mx-auto max-w-3xl">{room.description.map((p, i) => <p key={p} className={i ? "mt-6 text-lg text-muted" : "font-display text-h3 text-cocoa"}>{p}</p>)}</div>
      </section>
      <section aria-label="Photographs" className="wrap pb-[clamp(5rem,13vh,9rem)]">
        <GalleryGrid items={room.gallery.filter((id) => id !== "glass-bath")} columns="columns-2 md:columns-3" />
      </section>
      <Section id="amenities" title="In the room" tone="mist"><div className="mx-auto max-w-4xl"><AmenityGrid items={room.amenities} /></div></Section>
      <Rate />
      <p className="bg-glacier px-6 py-14 text-center"><Link href={`/stay/${other.slug}`} className="link-line font-display text-3xl">Or see {other.name}</Link></p>
    </div>
  );
}
