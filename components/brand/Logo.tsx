import Link from "next/link";
import { cn } from "@/lib/utils";

const star = "M100 47C101.8 57.8 104.2 60.2 115 62C104.2 63.8 101.8 66.2 100 77C98.2 66.2 95.8 63.8 85 62C95.8 60.2 98.2 57.8 100 47Z";

/** The Sky Arch emblem: a star over a mountain ridge and water, inside an arch. Inherits the text colour. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="28 24 144 164" aria-hidden className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M34 184V96a66 66 0 0 1 132 0v88" strokeWidth="5.5" />
      <path d="M48 132 78 100l13 13 20-27 41 46" strokeWidth="5.5" />
      <path className="stroke-accent" strokeWidth="4.5" d="M50 148q12.500-7 25 0t25 0t25 0t25 0M62 162q12.700-7 25.400 0t25.400 0t25.400 0M76 176q12-7 24 0t24 0" />
      <path className="fill-accent" stroke="none" d={star} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex min-h-11 items-center gap-2.5 leading-none", className)}>
      <Mark className="h-10 w-auto shrink-0 text-star" />
      <span>
        <span className="block whitespace-nowrap font-display text-[1.05rem] font-normal uppercase tracking-[0.16em] sm:text-[1.15rem]">Akash Lavish</span>
        <span className="mt-1 block font-mono text-[0.55rem] uppercase tracking-[0.55em] text-accent">Resort</span>
      </span>
    </Link>
  );
}
