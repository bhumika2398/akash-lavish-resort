import "server-only";
import nodemailer from "nodemailer";

export class MailNotConfiguredError extends Error {}

export async function sendMail({ subject, text, replyTo }: { subject: string; text: string; replyTo?: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) throw new MailNotConfiguredError("SMTP is not configured");
  const port = Number(SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transport.sendMail({
    from: MAIL_FROM || SMTP_USER, to: MAIL_TO, replyTo,
    subject: subject.replace(/[\r\n]+/g, " "), text,
  });
}
