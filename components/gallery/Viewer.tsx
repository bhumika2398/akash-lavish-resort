"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState, type Ref } from "react";
import { ArrowLeft, ArrowRight, Share2, X, ZoomIn, ZoomOut } from "lucide-react";
import { frameCredit, stayLink, type Shot } from "@/data/gallery";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

export interface View { items: Shot[]; index: number; origin: string | null }
interface StageProps extends View { onIndex: (i: number) => void; onClose: () => void }
const button = "grid size-11 shrink-0 place-items-center border border-white/35 transition-colors hover:bg-star hover:text-ink";

/** The glass viewer. The caller opens the dialog inside the click, so the frame can travel into it. */
export function Viewer({ ref, view, onIndex, onClose }: { ref: Ref<HTMLDialogElement>; view: View | null; onIndex: (i: number) => void; onClose: () => void }) {
  return (
    <dialog ref={ref} aria-label="Photograph and film viewer" className="viewer text-white" onCancel={(e) => { e.preventDefault(); onClose(); }} data-lenis-prevent>
      {view && <Stage {...view} onIndex={onIndex} onClose={onClose} />}
    </dialog>
  );
}

function Stage({ items, index, origin, onIndex, onClose }: StageProps) {
  const shot = items[index];
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ distance: 1, zoom: 1, startX: 0, startY: 0, panX: 0, panY: 0, pinched: false });
  const strip = useRef<HTMLOListElement>(null);
  const go = (i: number) => { setZoom(1); setPan({ x: 0, y: 0 }); onIndex((i + items.length) % items.length); };
  const scale = (z: number) => { const next = Math.min(4, Math.max(1, z)); setZoom(next); if (next === 1) setPan({ x: 0, y: 0 }); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "+" || e.key === "=") scale(zoom + 0.5);
      if (e.key === "-") scale(zoom - 0.5);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });
  useEffect(() => {
    const list = strip.current, current = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && current) list.scrollTo({ left: current.offsetLeft - list.offsetLeft - list.clientWidth / 2, behavior: "smooth" });
  }, [index]);

  const share = async () => {
    const url = `${location.origin}/gallery?photo=${shot.id}`;
    try {
      if (navigator.share) await navigator.share({ title: shot.caption, url });
      else { await navigator.clipboard.writeText(url); toast("Link copied."); }
    } catch (e) { if ((e as Error).name !== "AbortError") toast(url, false); }
  };
  const spread = () => { const [a, b] = [...pointers.current.values()]; return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)); };
  const photo = shot.type === "photo";
  const link = stayLink[shot.category];

  return (
    <div className="relative isolate flex h-full flex-col">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-night"><Image src={shot.still} alt="" fill sizes="20vw" className="scale-125 object-cover opacity-45 blur-2xl" /></div>
      <div className="glass-dark m-2 flex min-h-0 flex-1 flex-col gap-3 !rounded-none p-3 sm:m-4 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <p aria-live="polite" className="credit min-w-0 leading-6 text-star">{frameCredit(shot, index + 1)}</p>
          <button type="button" autoFocus className={button} onClick={onClose} aria-label="Close viewer"><X className="size-4" /></button>
        </div>
        <div className="relative min-h-0 flex-1 select-none overflow-hidden" style={{ touchAction: photo ? "none" : "auto" }}
          onWheel={(e) => { if (photo) scale(zoom - e.deltaY * 0.0025); }}
          onDoubleClick={() => { if (photo) scale(zoom > 1 ? 1 : 2.4); }}
          onPointerDown={(e) => {
            if (!photo) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
            const g = gesture.current;
            if (pointers.current.size === 2) { g.distance = spread(); g.zoom = zoom; g.pinched = true; }
            else { g.startX = e.clientX; g.startY = e.clientY; g.panX = pan.x; g.panY = pan.y; g.pinched = false; }
          }}
          onPointerMove={(e) => {
            if (!pointers.current.has(e.pointerId)) return;
            pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
            const g = gesture.current;
            if (pointers.current.size === 2) scale((g.zoom * spread()) / g.distance);
            else if (zoom > 1) setPan({ x: g.panX + e.clientX - g.startX, y: g.panY + e.clientY - g.startY });
          }}
          onPointerUp={(e) => { if (!pointers.current.delete(e.pointerId)) return; const g = gesture.current, d = e.clientX - g.startX; if (!g.pinched && zoom === 1 && Math.abs(d) > 50) go(index + (d < 0 ? 1 : -1)); }}
          onPointerCancel={(e) => { pointers.current.delete(e.pointerId); }}>
          <motion.div key={shot.id} layoutId={origin ?? undefined} className="absolute inset-0" initial={origin ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            {shot.film
              ? <video key={shot.id} src={shot.film} poster={shot.still} controls autoPlay playsInline loop aria-label={shot.alt} className="absolute inset-0 h-full w-full object-contain" />
              : <Image src={shot.still} alt={shot.alt} fill sizes="100vw" draggable={false} className="object-contain" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, cursor: zoom > 1 ? "grab" : "zoom-in" }} />}
          </motion.div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="mr-auto basis-full sm:flex-1 sm:basis-0"><span className="block font-display text-xl">{shot.caption}</span>{link && <Link href={link.href} onClick={onClose} className="inline-flex min-h-11 items-center text-star underline underline-offset-4">{link.label}</Link>}</p>
          <button type="button" className={button} onClick={() => go(index - 1)} aria-label="Previous"><ArrowLeft className="size-4" /></button>
          {photo && <button type="button" className={button} onClick={() => scale(zoom > 1 ? 1 : 2.4)} aria-pressed={zoom > 1} aria-label="Zoom">{zoom > 1 ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}</button>}
          <button type="button" className={button} onClick={share} aria-label="Share"><Share2 className="size-4" /></button>
          <button type="button" className={button} onClick={() => go(index + 1)} aria-label="Next"><ArrowRight className="size-4" /></button>
        </div>
        <ol ref={strip} aria-label="All frames" className="scrollbar-none flex shrink-0 gap-1.5 overflow-x-auto">
          {items.map((s, i) => <li key={s.id} className="shrink-0"><button type="button" onClick={() => go(i)} aria-current={i === index} aria-label={s.alt} className={cn("relative block h-12 w-16 overflow-hidden border-2", i === index ? "border-star" : "border-transparent opacity-60 hover:opacity-100")}><Image src={s.still} alt="" fill sizes="70px" className="object-cover" /></button></li>)}
        </ol>
      </div>
    </div>
  );
}
