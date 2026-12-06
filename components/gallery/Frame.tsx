"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState, type CSSProperties } from "react";
import type { Shot } from "@/data/gallery";
import { cn } from "@/lib/utils";

export type Open = (shot: Shot, layoutId: string) => void;

/** One clickable picture. Clips play silently while the pointer or focus is on them. */
export function Frame({ shot, origin, onOpen, sizes, preload, className, shape = "cut-a", style }: { shot: Shot; origin: string; onOpen: Open; sizes: string; preload?: boolean; className?: string; shape?: string; style?: CSSProperties }) {
  const [hover, setHover] = useState(false);
  const layoutId = `${origin}-${shot.id}`;
  return (
    <button type="button" data-view aria-label={`View ${shot.alt}`} onClick={() => onOpen(shot, layoutId)} style={style}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(true); }} onPointerLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}
      className={cn("group relative block h-full w-full overflow-hidden bg-night", shape, className)}>
      <motion.span layoutId={layoutId} className="absolute inset-0 block">
        <Image src={shot.still} alt="" fill sizes={sizes} preload={preload} placeholder="blur" blurDataURL={shot.blur} className="object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-110" style={{ objectPosition: shot.focal }} />
        {shot.preview && hover && <video src={shot.preview} muted loop playsInline autoPlay aria-hidden tabIndex={-1} className="pointer-events-none absolute inset-0 h-full w-full object-cover" />}
      </motion.span>
      <span aria-hidden className="absolute inset-0 border-star group-focus-visible:border-4" />
      {shot.type === "video" && !hover && <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-night/60 text-white"><Play className="size-4 fill-current" /></span>}
    </button>
  );
}
