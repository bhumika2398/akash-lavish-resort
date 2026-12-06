import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { site } from "@/data/site";

const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["giant", "h1", "h2", "h3", "body", "label"] }] } },
});

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

/** Without a configured number these fall back to the contact page rather than a dead link. */
export const telHref = () => (site.contact.phone ? `tel:${site.contact.phone.replace(/[^\d+]/g, "")}` : "/contact");

export const whatsappHref = (message: string = site.contact.whatsappMessage) =>
  site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`
    : "/contact";
