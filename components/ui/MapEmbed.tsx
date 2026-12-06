"use client";
import { useState } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function MapEmbed({ className }: { className?: string }) {
  const [ready, setReady] = useState(false);
  return (
    <div className={cn("relative min-h-72 border border-line", !ready && "skeleton", className)}>
      <iframe title={`Map showing ${site.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" onLoad={() => setReady(true)} className="absolute inset-0 h-full w-full border-0 saturate-[.7] sepia-[.15]" />
    </div>
  );
}
