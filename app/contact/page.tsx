import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { findRoom, rooms } from "@/data/rooms";
import { fullAddress, site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/utils";
import { stayOptions, type Enquiry } from "@/lib/validation";

export const metadata: Metadata = { title: "Contact and Booking", description: "Enquire about the cottages, glass house or villa. Phone, WhatsApp, email and directions.", alternates: { canonical: "/contact" } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const one = (k: string, ok: RegExp) => { const v = q[k]; return typeof v === "string" && ok.test(v) ? v : undefined; };
  const raw = one("stay", /./);
  const room = raw ? findRoom(raw) : undefined;
  const stay = room ? stayOptions[rooms.indexOf(room)] : stayOptions.find((s) => s === raw);
  const date = /^\d{4}-\d{2}-\d{2}$/;
  const defaults = Object.fromEntries(Object.entries({ stay, checkIn: one("checkIn", date), checkOut: one("checkOut", date), guests: one("guests", /^\d{1,3}$/), email: one("email", /^[^\s@]{1,64}@[^\s@]{1,120}\.[a-z]{2,24}$/i) }).filter(([, v]) => v)) as Partial<Enquiry>;
  const { contact } = site;
  const ways = [
    { label: "Phone", href: telHref(), value: contact.phone },
    { label: "WhatsApp", href: whatsappHref(), value: contact.phone },
    { label: "Email", href: contact.email ? `mailto:${contact.email}` : "#enquire", value: contact.email },
  ];
  return (
    <div>
      <PageHero image="cottage-day" eyebrow="Contact" title="Come and stay." subtitle="Write, call or message. Whichever is easiest." crumbs={[{ label: "Contact" }]} />
      <ul className="wrap grid sm:grid-cols-3">{ways.map((w) => <li key={w.label} className="border-b border-line sm:border-r sm:first:border-l"><a href={w.href} className="block p-5 hover:bg-sand"><span className="label block text-accent">{w.label}</span><span className="mt-1 block font-display text-2xl [overflow-wrap:anywhere]">{w.value}</span></a></li>)}</ul>
      <Section id="enquire" index="01" label="Enquire" title="Tell us when." intro="Share your dates and we will confirm what is free. No payment is taken here.">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7"><ContactForm key={JSON.stringify(defaults)} defaults={defaults} /></div>
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <MapEmbed className="aspect-[4/3]" />
            <p className="text-muted">{fullAddress()}</p>
          </div>
        </div>
      </Section>
    </div>
  );
}
