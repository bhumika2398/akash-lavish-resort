"use client";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, ButtonBody } from "@/components/ui/Button";
import { availabilitySchema, requestText, stayOptions, today, type StayOption } from "@/lib/validation";
import { postJson } from "@/lib/post";
import { toast } from "@/lib/toast";
import { whatsappHref } from "@/lib/utils";
import { site } from "@/data/site";

export const useToday = () => useSyncExternalStore(() => () => {}, today, () => "");

export function BookingBar({ defaultStay = "Not sure yet", surface = "glass" }: { defaultStay?: StayOption; surface?: string }) {
  const min = useToday();
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [error, setError] = useState<{ field: string; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = availabilitySchema.safeParse({ kind: "availability", ...Object.fromEntries(new FormData(form)) });
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      setError({ field: String(issue.path[0]), text: issue.message });
      (form.elements.namedItem(String(issue.path[0])) as HTMLElement | null)?.focus();
      return;
    }
    setError(null);
    const v = parsed.data;
    // Open WhatsApp inside the click, before any await, so it is not blocked.
    if (site.contact.whatsapp) window.open(whatsappHref(requestText(v)), "_blank", "noopener,noreferrer");
    setBusy(true);
    const failed = await postJson("/api/contact", v);
    setBusy(false);
    if (site.contact.whatsapp) toast(failed ? "Continue in WhatsApp to send your dates. We could not also email them." : "Dates sent. Continue in WhatsApp to finish.", !failed);
    else {
      toast(failed ? "Add your name and number below and send the enquiry." : "Dates sent. Add your name and number so we can reply.", !failed);
      router.push(`/contact?${new URLSearchParams({ checkIn: v.checkIn, checkOut: v.checkOut, guests: v.guests, stay: v.stay })}#enquire`);
    }
  }

  const field = (name: string) => ({ name, "aria-invalid": error?.field === name, "aria-describedby": error?.field === name ? "bk-error" : undefined });
  const cell = "block border-line p-2 lg:border-r";
  return (
    <form onSubmit={submit} noValidate aria-label="Check availability" className={`${surface} grid grid-cols-2 lg:grid-cols-[1fr_1fr_0.6fr_1.3fr_auto]`}>
      <label className={cell}><span className="field-label">Check-in</span><input {...field("checkIn")} type="date" min={min || undefined} onChange={(e) => setCheckIn(e.target.value)} className="field" /></label>
      <label className={cell}><span className="field-label">Check-out</span><input {...field("checkOut")} type="date" min={checkIn || min || undefined} className="field" /></label>
      <label className={cell}><span className="field-label">Guests</span><input {...field("guests")} type="number" inputMode="numeric" min={1} defaultValue={2} className="field" /></label>
      <label className={cell}><span className="field-label">Accommodation</span><select {...field("stay")} defaultValue={defaultStay} className="field">{stayOptions.map((s) => <option key={s}>{s}</option>)}</select></label>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[999rem]" />
      <div className="col-span-2 flex items-end p-2 lg:col-span-1"><button type="submit" disabled={busy} className={buttonClass("star", "min-h-11 w-full")}><ButtonBody>{busy ? "Sending…" : "Check Availability"}</ButtonBody></button></div>
      {error && <p id="bk-error" role="alert" className="field-error col-span-full px-3 pb-2">{error.text}</p>}
    </form>
  );
}
