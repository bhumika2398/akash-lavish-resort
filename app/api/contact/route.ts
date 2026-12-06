import { handleForm } from "@/lib/api";
import { requestSchema, requestText, requestTitle } from "@/lib/validation";

export const POST = (req: Request) =>
  handleForm(req, "contact", requestSchema, (r) => ({
    subject: `${requestTitle(r)}: ${"name" in r ? r.name : `${r.checkIn} to ${r.checkOut}`}`,
    text: requestText(r),
    replyTo: r.kind === "enquiry" ? r.email : undefined,
  }));
