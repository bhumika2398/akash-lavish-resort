"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToday } from "@/components/booking/BookingBar";
import { buttonClass, ButtonBody } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { requestText, tableSchema, type TableRequest } from "@/lib/validation";
import { postJson } from "@/lib/post";
import { toast } from "@/lib/toast";
import { whatsappHref } from "@/lib/utils";
import { site } from "@/data/site";

export function ReserveForm() {
  const min = useToday();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<TableRequest>({ resolver: zodResolver(tableSchema), defaultValues: { kind: "table", name: "", phone: "", date: "", time: "", guests: "2", message: "", company: "" } });
  const bind = (n: keyof TableRequest) => ({ id: `t-${n}`, className: "field", "aria-invalid": !!errors[n], "aria-describedby": errors[n] ? `t-${n}-error` : undefined, ...register(n) });
  const field = (n: keyof TableRequest, label: string) => ({ id: `t-${n}`, label, error: errors[n]?.message });
  const send = handleSubmit(async (v) => {
    const error = await postJson("/api/contact", v);
    toast(error ?? "Request sent. We will confirm your table.", !error);
    if (!error) reset();
  });
  const viaWhatsApp = handleSubmit((v) => {
    if (!site.contact.whatsapp) return toast("The WhatsApp number has not been added yet.", false);
    window.open(whatsappHref(requestText(v)), "_blank", "noopener,noreferrer");
  });
  return (
    <form onSubmit={send} noValidate className="grid grid-cols-2 gap-3">
      <Field {...field("name", "Name")}><input {...bind("name")} autoComplete="name" /></Field>
      <Field {...field("phone", "Phone")}><input {...bind("phone")} type="tel" autoComplete="tel" /></Field>
      <Field {...field("date", "Date")}><input {...bind("date")} type="date" min={min || undefined} /></Field>
      <Field {...field("time", "Time")}><input {...bind("time")} type="time" /></Field>
      <Field {...field("guests", "Guests")}><input {...bind("guests")} type="number" inputMode="numeric" min={1} /></Field>
      <Field {...field("message", "Notes")}><input {...bind("message")} /></Field>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden {...register("company")} className="absolute -left-[999rem]" />
      <button type="submit" disabled={isSubmitting} className={buttonClass("ink", "col-span-2 sm:col-span-1")}><ButtonBody>{isSubmitting ? "Sending…" : "Reserve a Table"}</ButtonBody></button>
      <button type="button" onClick={viaWhatsApp} className={buttonClass("outline", "col-span-2 sm:col-span-1")}><ButtonBody>Send on WhatsApp</ButtonBody></button>
    </form>
  );
}
