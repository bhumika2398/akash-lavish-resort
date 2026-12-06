import type { Metadata } from "next";
import { Legal } from "@/components/ui/Legal";

export const metadata: Metadata = { title: "Terms" };

export default function Page() {
  return <Legal title="Terms" image="cottage-wide" sections={[
    ["Enquiries", "Sending an enquiry does not confirm a booking. A booking is confirmed only when we say so in writing."],
    ["Rates", "Prices shown are starting rates and may vary by season, dates and occupancy."],
    ["Cancellations", "[CONFIRM] notice period and refunds. Cancellation terms are shared with your booking confirmation."],
    ["Website content", "Images and descriptions are indicative. Details of rooms and services may change."],
  ]} />;
}
