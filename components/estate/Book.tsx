"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Phone } from "lucide-react";
import { Sheet } from "@/components/ui/Sheet";
import { WhatsApp } from "@/components/ui/Icons";
import { stayPackage } from "@/data/package";
import { site } from "@/data/site";
import { cn, telHref, whatsappHref } from "@/lib/utils";

const EVENT = "akash:book";
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** The one call to action on the site. Opens the date sheet from anywhere. */
export function BookButton({ className, children = "Check dates" }: { className?: string; children?: ReactNode }) {
  return <button type="button" aria-haspopup="dialog" onClick={() => dispatchEvent(new Event(EVENT))} className={cn("cta", className)}>{children}</button>;
}

export function BookHost() {
  const [open, setOpen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [arrive, setArrive] = useState("");
  useEffect(() => {
    const show = () => setOpen(true);
    addEventListener(EVENT, show);
    return () => removeEventListener(EVENT, show);
  }, []);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const message = `Hello ${site.name}, I would like to check dates.\nArrive: ${f.get("arrive")}\nLeave: ${f.get("leave")}\nGuests: ${f.get("guests")}\nStay: ${f.get("stay")}`;
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  };
  const today = open ? new Date().toLocaleDateString("en-CA") : undefined;
  return (
    <Sheet open={open} onClose={() => setOpen(false)} label="Check dates" className="book-sheet">
      <form onSubmit={send} className="mx-auto flex min-h-full max-w-md flex-col justify-center gap-4 px-6 py-16">
        <h2 className="text-h2">When shall we expect you?</h2>
        <div className="grid grid-cols-2 gap-3">
          <label className="ask">Arrive<input required type="date" name="arrive" min={today} value={arrive} onChange={(e) => setArrive(e.target.value)} /></label>
          <label className="ask">Leave<input required type="date" name="leave" min={arrive || today} /></label>
          <label className="ask">Guests<input required type="number" name="guests" min={1} max={200} value={guests || ""} onChange={(e) => setGuests(Number(e.target.value))} /></label>
          <label className="ask">Stay<select name="stay" defaultValue="Either"><option>Either</option><option>Mangalore cottage</option><option>Glass house</option></select></label>
        </div>
        <p className="flex items-baseline justify-between gap-4 border-y border-line py-4">
          <span>{stayPackage.name}<span className="block text-sm text-muted">{guests || 0} × {rupees(stayPackage.price)}</span></span>
          <span className="font-display text-4xl">{rupees((guests || 0) * stayPackage.price)}</span>
        </p>
        <button type="submit" className="cta w-full"><WhatsApp className="size-5" />Send on WhatsApp</button>
        <a href={telHref()} className="cta cta-line w-full"><Phone className="size-4" />{site.contact.phone}</a>
        <p className="text-sm text-muted">An estimate only. The resort confirms availability and the final price.</p>
      </form>
    </Sheet>
  );
}
