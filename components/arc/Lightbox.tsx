"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Share2, ZoomIn, ZoomOut } from "lucide-react";
import { Sheet } from "@/components/ui/Sheet";
import { images, type ImageKey, type SiteImage } from "@/data/media";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

/** Glass viewer: arrow keys, swipe, zoom (button, double click or Z), caption and share link. */
export function Lightbox({ ids, index, onIndex }: { ids: ImageKey[]; index: number | null; onIndex: (i: number | null) => void }) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const startX = useRef<number | null>(null);
  const current: SiteImage | null = index === null ? null : images[ids[index]];
  const step = (d: number) => { if (index !== null) { setZoom(false); onIndex((index + d + ids.length) % ids.length); } };
  const close = () => { setZoom(false); onIndex(null); };
  const share = async () => {
    if (index === null) return;
    const url = `${location.origin}/gallery?photo=${ids[index]}`;
    try {
      if (navigator.share) await navigator.share({ title: images[ids[index]].caption, url });
      else { await navigator.clipboard.writeText(url); toast("Link copied."); }
    } catch (e) { if ((e as Error).name !== "AbortError") toast(url, false); }
  };
  const point = (e: React.PointerEvent) => { const r = e.currentTarget.getBoundingClientRect(); setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); };
  const button = "grid size-11 shrink-0 place-items-center border border-white/40 hover:bg-star hover:text-ink";
  return (
    <Sheet open={current !== null} onClose={close} label="Photograph viewer" onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); if (e.key.toLowerCase() === "z") setZoom((z) => !z); }}>
      {current?.src && index !== null && (
        <div className="flex h-full flex-col gap-3 p-3 pt-16">
          <div className={cn("relative flex-1 select-none overflow-hidden", zoom ? "cursor-zoom-out touch-none" : "cursor-zoom-in touch-pan-y")}
            onDoubleClick={() => setZoom((z) => !z)} onPointerMove={(e) => zoom && point(e)}
            onPointerDown={(e) => { startX.current = e.clientX; point(e); }}
            onPointerUp={(e) => { const d = e.clientX - (startX.current ?? e.clientX); if (!zoom && Math.abs(d) > 50) step(d < 0 ? 1 : -1); startX.current = null; }}>
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" draggable={false} className="object-contain transition-transform duration-700 ease-soft" style={{ transform: zoom ? "scale(2.4)" : "none", transformOrigin: origin }} />
          </div>
          <div className="mx-auto flex w-full max-w-3xl items-center gap-2">
            <button type="button" className={button} onClick={() => step(-1)} aria-label="Previous photograph"><ArrowLeft className="size-4" strokeWidth={1.4} /></button>
            <p aria-live="polite" className="min-w-0 flex-1 text-center">{current.caption}<span className="label mt-1 block">{index + 1} / {ids.length}</span></p>
            <button type="button" className={button} onClick={() => setZoom((z) => !z)} aria-pressed={zoom} aria-label="Zoom">{zoom ? <ZoomOut className="size-4" strokeWidth={1.4} /> : <ZoomIn className="size-4" strokeWidth={1.4} />}</button>
            <button type="button" className={button} onClick={share} aria-label="Share this photograph"><Share2 className="size-4" strokeWidth={1.4} /></button>
            <button type="button" className={button} onClick={() => step(1)} aria-label="Next photograph"><ArrowRight className="size-4" strokeWidth={1.4} /></button>
          </div>
        </div>
      )}
    </Sheet>
  );
}
