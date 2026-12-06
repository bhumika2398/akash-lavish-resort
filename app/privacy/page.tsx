import type { Metadata } from "next";
import { Legal } from "@/components/ui/Legal";

export const metadata: Metadata = { title: "Privacy" };

export default function Page() {
  return <Legal title="Privacy" image="stone-steps" sections={[
    ["What we collect", "The details you type into our enquiry, booking and table forms: name, phone number, email, dates, guest count and your message."],
    ["How we use it", "To answer your enquiry and manage your stay. We do not sell it."],
    ["Third parties", "Our email provider carries your messages. The contact page embeds Google Maps, and WhatsApp links open WhatsApp. Each has its own privacy policy."],
    ["Your choices", "Contact us to see, correct or delete your details."],
  ]} />;
}
