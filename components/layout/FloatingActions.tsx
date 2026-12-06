"use client";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { BookButton } from "@/components/estate/Book";
import { WhatsApp } from "@/components/ui/Icons";
import { stayPackage } from "@/data/package";
import { cn, telHref, whatsappHref } from "@/lib/utils";

/** Phones only: one bar, shown once the opening has scrolled away and hidden at the footer. */
export function FloatingActions() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const check = () => setOn(scrollY > innerHeight * 0.7 && scrollY + innerHeight < document.documentElement.scrollHeight - 280);
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);
  const round = "grid size-12 shrink-0 place-items-center rounded-full border border-mist/30";
  return (
    <nav aria-label="Quick actions" inert={!on} className={cn("frost-bar fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 text-mist transition-transform duration-500 ease-soft md:hidden", !on && "translate-y-full")}>
      <p className="mr-auto leading-tight"><span className="block font-display text-2xl">₹{stayPackage.price.toLocaleString("en-IN")}</span><span className="text-xs">{stayPackage.unit}</span></p>
      <a href={telHref()} aria-label="Call the resort" className={round}><Phone className="size-4" /></a>
      <a href={whatsappHref()} aria-label="Message us on WhatsApp" className={round}><WhatsApp className="size-5" /></a>
      <BookButton className="cta-small">Dates</BookButton>
    </nav>
  );
}
