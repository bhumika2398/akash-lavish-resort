"use client";
import { useEffect, useState } from "react";
import { Mark } from "@/components/brand/Logo";

/** The first page paints at once; later navigations fade up through Night Ink with the emblem. */
let visited = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [veil] = useState(() => visited);
  useEffect(() => { visited = true; }, []);
  return (
    <>
      {veil && <div aria-hidden className="veil pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-night text-star"><Mark className="h-20 w-auto" /></div>}
      <div className="page-in">{children}</div>
    </>
  );
}
