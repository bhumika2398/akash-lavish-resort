"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { BookButton } from "@/components/estate/Book";
import { Sheet } from "@/components/ui/Sheet";
import { nav, site } from "@/data/site";
import { cn, telHref, whatsappHref } from "@/lib/utils";

const views: Record<string, string> = { "/": "lake-dusk", "/resort": "path-aframe", "/stay": "cottage-night", "/dining": "mango-grove", "/activities": "rope-course", "/gallery": "lake-gold", "/contact": "cottage-day" };

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [over, setOver] = useState("/");
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  const close = () => setOpen(false);
  return (
    <header className={cn("dark-section fixed inset-x-0 top-0 z-50 transition-colors duration-500", scrolled ? "frost-bar" : "!bg-transparent bg-gradient-to-b from-night/70 to-transparent")}>
      <div className="wrap grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-3 max-sm:px-4">
        <button type="button" onClick={() => { setOver(path); setOpen(true); }} aria-haspopup="dialog" className="group flex min-h-11 min-w-11 items-center gap-3 justify-self-start">
          <span aria-hidden className="grid gap-1.5"><span className="block h-px w-7 bg-current" /><span className="block h-px w-5 bg-current transition-[width] group-hover:w-7" /></span>
          <span className="max-sm:sr-only">Menu</span>
        </button>
        <Logo />
        <BookButton className="cta-small justify-self-end max-sm:!px-3 max-sm:!text-xs">Book</BookButton>
      </div>
      <Sheet open={open} onClose={close} label="Site menu">
        <div className="mx-auto grid min-h-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <nav aria-label="Primary">
            <ul>{nav.map((n, i) => <li key={n.href} className="menu-item" style={{ animationDelay: `${i * 60}ms` }}><Link href={n.href} onClick={close} onPointerEnter={() => setOver(n.href)} onFocus={() => setOver(n.href)} aria-current={path === n.href ? "page" : undefined} className="block py-1.5 font-display text-[clamp(2.4rem,6vh,4.2rem)] leading-tight transition-[translate,color] duration-500 ease-soft hover:translate-x-3 hover:text-star aria-[current=page]:italic">{n.label}</Link></li>)}</ul>
            <p className="mt-8 flex flex-wrap gap-x-6"><a href={telHref()} className="inline-flex min-h-11 items-center">{site.contact.phone}</a><a href={whatsappHref()} className="inline-flex min-h-11 items-center">WhatsApp</a></p>
          </nav>
          <div aria-hidden className="relative hidden h-[70svh] overflow-hidden rounded-t-full lg:block">
            <Image key={over} src={`/media/photos/${views[over] ?? "lake-dusk"}.jpg`} alt="" fill sizes="40vw" className="fade-up object-cover" />
          </div>
        </div>
      </Sheet>
    </header>
  );
}
