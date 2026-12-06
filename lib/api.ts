import "server-only";
import type { z } from "zod";
import { MailNotConfiguredError, sendMail } from "./mail";
import { clientIp, rateLimit } from "./rate-limit";

type Mail = Parameters<typeof sendMail>[0];

export async function handleForm<S extends z.ZodType<{ company?: string }>>(
  req: Request, scope: string, schema: S, toMail: (data: z.output<S>) => Mail,
) {
  if (!rateLimit(`${scope}:${clientIp(req)}`)) {
    return Response.json({ error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 400 });
  }
  if (parsed.data.company) return Response.json({ ok: true }); // bot: accept silently
  try {
    await sendMail(toMail(parsed.data));
    return Response.json({ ok: true });
  } catch (err) {
    console.error(`[${scope}]`, err);
    const unset = err instanceof MailNotConfiguredError;
    return Response.json(
      { error: unset ? "Email is not set up yet. Please call or send your details on WhatsApp." : "We could not send that just now. Please try again or use WhatsApp." },
      { status: unset ? 503 : 502 },
    );
  }
}
