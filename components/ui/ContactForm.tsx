"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToday } from "@/components/booking/BookingBar";
import { enquirySchema, requestText, stayOptions, type Enquiry } from "@/lib/validation";
import { postJson } from "@/lib/post";
import { toast } from "@/lib/toast";
import { cn, whatsappHref } from "@/lib/utils";
import { site } from "@/data/site";
import { buttonClass, ButtonBody } from "./Button";
import { Field } from "./Field";
import { WhatsApp } from "./Icons";

const chips = [
  { label: "Book a cottage", stay: "Mangalore Cottage", message: "I would like to book a cottage." },
  { label: "Group enquiry", stay: "Not sure yet", message: "We are a group and would like to know what you can arrange." },
  { label: "Event / wedding", stay: "Not sure yet", message: "I am planning an event or wedding. Please share what is possible." },
] as const;

export function ContactForm({ defaults }: { defaults?: Partial<Enquiry> }) {
  const [chip, setChip] = useState("");
  const min = useToday();
  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { kind: "enquiry", name: "", phone: "", email: "", checkIn: "", checkOut: "", guests: "2", stay: "Not sure yet", message: "", company: "", ...defaults },
  });
  const bind = (n: keyof Enquiry) => ({ id: `f-${n}`, className: "field", "aria-invalid": !!errors[n], "aria-describedby": errors[n] ? `f-${n}-error` : undefined, ...register(n) });
  const field = (n: keyof Enquiry, label: string) => ({ id: `f-${n}`, label, error: errors[n]?.message });
  const byEmail = handleSubmit(async (v) => {
    const error = await postJson("/api/contact", v);
    toast(error ?? "Thank you. Your enquiry is with us.", !error);
    if (!error) { reset(); setChip(""); }
  });
  const byWhatsApp = handleSubmit((v) => {
    if (!site.contact.whatsapp) return toast("The WhatsApp number has not been added yet.", false);
    window.open(whatsappHref(requestText(v)), "_blank", "noopener,noreferrer");
  });
  return (
    <form onSubmit={byEmail} noValidate className="grid grid-cols-2 gap-3">
      <div role="group" aria-label="Quick replies" className="col-span-2 flex flex-wrap gap-2">
        {chips.map((c) => <button key={c.label} type="button" aria-pressed={chip === c.label} onClick={() => { setChip(c.label); setValue("stay", c.stay); setValue("message", c.message); }} className={cn("label min-h-11 border px-4", chip === c.label ? "border-night bg-night text-mist" : "border-line hover:border-ink")}>{c.label}</button>)}
      </div>
      <Field {...field("name", "Name")}><input {...bind("name")} autoComplete="name" /></Field>
      <Field {...field("phone", "Phone")}><input {...bind("phone")} type="tel" autoComplete="tel" /></Field>
      <Field {...field("email", "Email")} className="col-span-2"><input {...bind("email")} type="email" autoComplete="email" /></Field>
      <Field {...field("checkIn", "Check-in")}><input {...bind("checkIn")} type="date" min={min || undefined} /></Field>
      <Field {...field("checkOut", "Check-out")}><input {...bind("checkOut")} type="date" min={min || undefined} /></Field>
      <Field {...field("guests", "Guests")}><input {...bind("guests")} type="number" inputMode="numeric" min={1} /></Field>
      <Field {...field("stay", "Accommodation")}><select {...bind("stay")}>{stayOptions.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field {...field("message", "Message (optional)")} className="col-span-2"><textarea {...bind("message")} rows={3} /></Field>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden {...register("company")} className="absolute -left-[999rem]" />
      <button type="submit" disabled={isSubmitting} className={buttonClass("star", "col-span-2 sm:col-span-1")}><ButtonBody>{isSubmitting ? "Sending…" : "Enquire"}</ButtonBody></button>
      <button type="button" onClick={byWhatsApp} className={buttonClass("outline", "col-span-2 sm:col-span-1")}><WhatsApp className="size-4" />Send on WhatsApp</button>
    </form>
  );
}
