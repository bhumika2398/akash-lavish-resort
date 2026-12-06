"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Parallax } from "@/components/motion/Depth";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { shots } from "@/data/gallery";
import { Frame, type Open } from "./Frame";

/* Seven places along an arc: angle from the top in degrees, depth layer (1 far, 3 near). */
const places = [
  { angle: -122, depth: 3 }, { angle: -80, depth: 1 }, { angle: -40, depth: 2 }, { angle: 0, depth: 1 },
  { angle: 40, depth: 2 }, { angle: 80, depth: 1 }, { angle: 122, depth: 3 },
];
const along = (angle: number) => ({ x: 50 + 40 * Math.sin((angle * Math.PI) / 180), y: 46 - 31 * Math.cos((angle * Math.PI) / 180) });
const point = (angle: number) => { const p = along(angle); return { left: `${p.x.toFixed(2)}%`, top: `${p.y.toFixed(2)}%` }; };
/* The flight is drawn with transforms (container units), so nothing in the layout moves. */
function flight(angle: number) {
  const end = along(angle), path = [-70, -52, -34, -16, 0].map((d) => along(angle + d));
  return { x: path.map((p) => `${(p.x - end.x).toFixed(2)}cqw`), y: path.map((p) => `${(p.y - end.y).toFixed(2)}cqh`) };
}
const picks = ["glass-front", "path-aframe", "cottage-night", "lake-dusk", "cottage-bed", "rope-course", "v-glass-path"];
const sizes = ["w-[24vw] sm:w-[min(13vw,21svh)]", "w-[28vw] sm:w-[min(14.5vw,24svh)]", "w-[32vw] sm:w-[min(16vw,27svh)]"];
const ease = [0.22, 1, 0.36, 1] as const;

export function GalleryHero({ onOpen }: { onOpen: Open }) {
  const still = useReducedMotion();
  const clips = shots.filter((s) => s.type === "video").length;
  return (
    <section aria-labelledby="gallery-title" className="relative isolate overflow-hidden bg-night text-white">
      <Parallax className="relative h-svh min-h-[40rem]">
        <div aria-hidden className="fade-up absolute inset-0 -z-20"><div className="kenburns absolute inset-0"><LoopVideo id="lake" priority /></div></div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-night/65" />
        <div aria-hidden className="vignette -z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-16 [container-type:size] [perspective:1200px]">
          <ul className="absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d] [transform:rotateX(calc(var(--py,0)*-12deg))_rotateY(calc(var(--px,0)*12deg))]">
            {places.map((p, i) => {
              const shot = shots.find((s) => s.id === picks[i])!;
              const path = flight(p.angle);
              return (
                <motion.li key={shot.id} className={`pointer-events-auto absolute ${sizes[p.depth - 1]} ${i === 0 || i === 6 ? "max-sm:hidden" : ""}`} style={{ ...point(p.angle), zIndex: p.depth, translate: "-50% -50%" }}
                  initial={still ? { opacity: 0 } : { x: path.x[0], y: path.y[0], opacity: 0 }}
                  animate={still ? { opacity: 1 } : { x: path.x, y: path.y, opacity: [0, 0.7, 1, 1, 1] }}
                  transition={{ duration: 0.9, delay: 0.5 + i * 0.13, ease }}>
                  <div className="transition-transform duration-500 ease-out" style={{ transform: `translate3d(calc(var(--px,0) * ${p.depth * -26}px), calc(var(--py,0) * ${p.depth * -18}px), ${(p.depth - 2) * 40}px) rotate(${p.angle * 0.2}deg)` }}>
                    <div className="aspect-[4/5] drop-shadow-[0_30px_30px_rgb(0_0_0/0.55)]"><Frame shot={shot} origin="hero" onOpen={onOpen} sizes="(min-width:640px) 16vw, 30vw" preload={p.depth > 1} shape={i % 2 ? "cut-b" : "cut-a"} className={p.depth === 1 ? "brightness-75" : ""} /></div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-[12%] z-10 flex flex-col items-center px-6 text-center sm:bottom-[8%]">
          <motion.span aria-hidden className="h-px w-24 bg-star" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.7, duration: 0.9, ease }} />
          <h1 id="gallery-title" className="mt-2 overflow-hidden pb-2 text-[clamp(2.8rem,min(7vw,11svh),6.5rem)] leading-[1.02] [text-shadow:0_6px_40px_rgb(0_0_0/0.8)]"><span className="title-in" style={{ animationDelay: "1.95s" }}>Look around.</span></h1>
          <p className="overflow-hidden text-white/85"><span className="title-in" style={{ animationDelay: "2.1s" }}>{shots.length - clips} photographs and {clips} clips, all taken here</span></p>
        </div>
      </Parallax>
    </section>
  );
}
