import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { AmbientSound } from "@/components/cinema/AmbientSound";
import { fullAddress, nav, site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/utils";

export function Footer() {
  const { contact } = site;
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:text-star hover:underline";
  return (
    <footer className="dark-section">
      <div className="wrap flex flex-col items-center gap-8 py-20 text-center">
        <Logo />
        <address className="not-italic text-muted"><p>{fullAddress()}</p><p className="flex flex-wrap justify-center gap-x-6 text-mist"><a href={telHref()} className={link}>{contact.phone}</a><a href={whatsappHref()} className={link}>WhatsApp</a><a href={`mailto:${contact.email}`} className={`${link} break-all`}>{contact.email}</a></p></address>
        <nav aria-label="Footer"><ul className="flex flex-wrap justify-center gap-x-6">{nav.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}</ul></nav>
        <AmbientSound />
        <p className="flex flex-wrap justify-center gap-x-5 border-t border-line pt-6 text-sm text-muted"><span className="inline-flex min-h-11 items-center">© {new Date().getFullYear()} {site.name}</span><Link href="/privacy" className={link}>Privacy</Link><Link href="/terms" className={link}>Terms</Link><Link href="/credits" className={link}>Photo credits</Link></p>
      </div>
    </footer>
  );
}
