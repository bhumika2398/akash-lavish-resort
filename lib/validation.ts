import { z } from "zod";

export const stayOptions = ["Mangalore Cottage", "The Glass House", "The Villa", "Not sure yet"] as const;
export type StayOption = (typeof stayOptions)[number];

/** Today in the resort's timezone, as YYYY-MM-DD. */
export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date");
const futureDate = date.refine((d) => d >= today(), "Date cannot be in the past");
const name = z.string().trim().min(2, "Please tell us your name").max(80);
const phone = z.string().trim().regex(/^\+?[\d\s-]{8,18}$/, "Enter a valid phone number");
const guests = z.string().regex(/^([1-9]|[1-9]\d|[1-4]\d\d|500)$/, "Between 1 and 500 guests");
const message = z.string().trim().max(1500, "Please keep it under 1500 characters");
/** Honeypot: people never see this field. */
const company = z.string().max(200).optional();
const afterCheckIn = (v: { checkIn: string; checkOut: string }) => v.checkOut > v.checkIn;
const checkOutIssue = { path: ["checkOut"], message: "Check-out must be after check-in" };

export const enquirySchema = z
  .object({ kind: z.literal("enquiry"), name, phone, email: z.email("Enter a valid email address").max(120), checkIn: futureDate, checkOut: date, guests, stay: z.enum(stayOptions, "Choose a stay"), message, company })
  .refine(afterCheckIn, checkOutIssue);

export const availabilitySchema = z
  .object({ kind: z.literal("availability"), checkIn: futureDate, checkOut: date, guests, stay: z.enum(stayOptions, "Choose a stay"), company })
  .refine(afterCheckIn, checkOutIssue);

export const tableSchema = z.object({ kind: z.literal("table"), name, phone, date: futureDate, time: z.string().regex(/^\d{2}:\d{2}$/, "Choose a time"), guests, message, company });

export const requestSchema = z.discriminatedUnion("kind", [enquirySchema, availabilitySchema, tableSchema]);

export type Enquiry = z.infer<typeof enquirySchema>;
export type Availability = z.infer<typeof availabilitySchema>;
export type TableRequest = z.infer<typeof tableSchema>;
export type AnyRequest = z.infer<typeof requestSchema>;

const titles = { enquiry: "Stay enquiry", availability: "Availability check", table: "Table reservation" };
const labels: Record<string, string> = { name: "Name", phone: "Phone", email: "Email", checkIn: "Check-in", checkOut: "Check-out", date: "Date", time: "Time", guests: "Guests", stay: "Stay", message: "Message" };

export const requestTitle = (r: AnyRequest) => titles[r.kind];
export const requestText = (r: AnyRequest) =>
  [`${titles[r.kind]} — Akash Lavish Resort`, ...Object.entries(r).filter(([k, v]) => labels[k] && v).map(([k, v]) => `${labels[k]}: ${v}`)].join("\n");
