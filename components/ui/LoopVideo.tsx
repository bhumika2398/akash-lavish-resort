"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { videos, type VideoKey } from "@/data/media";
import { cn } from "@/lib/utils";

type Net = Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };

/**
 * Muted background loop. The poster paints first; the film is only fetched once the element is
 * on screen, and never with data saver, a slow connection or reduced motion.
 */
export function LoopVideo({ id, className, priority }: { id: VideoKey; className?: string; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [size, setSize] = useState("720");

  useEffect(() => {
    const net = (navigator as Net).connection;
    if (net?.saveData || /2g/.test(net?.effectiveType ?? "") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The hero film waits for the page to finish loading so the poster stays the first paint.
    const start = () => { setSize(innerWidth >= 1280 ? "1080" : "720"); setAllowed(true); };
    // On phones the film waits for the first touch or scroll, so it never competes with the first paint.
    if (priority && innerWidth < 768) {
      const events = ["pointerdown", "scroll"] as const;
      const go = () => { events.forEach((e) => removeEventListener(e, go)); start(); };
      events.forEach((e) => addEventListener(e, go, { passive: true }));
      return () => events.forEach((e) => removeEventListener(e, go));
    }
    if (!priority || document.readyState === "complete") { const t = setTimeout(start, priority ? 1200 : 0); return () => clearTimeout(t); }
    let t: ReturnType<typeof setTimeout>;
    const onLoad = () => { t = setTimeout(start, 1200); };
    addEventListener("load", onLoad, { once: true });
    return () => { removeEventListener("load", onLoad); clearTimeout(t); };
  }, [priority]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !allowed) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !paused) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [allowed, paused, size]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- the poster must match the video frame exactly and paint immediately */}
      <img src={videos[id].poster} srcSet={`${videos[id].poster.replace(".jpg", "-small.jpg")} 960w, ${videos[id].poster} 1920w`} sizes="(max-width: 767px) 960px, 100vw" alt={videos[id].alt} fetchPriority={priority ? "high" : "auto"} loading={priority ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />
      {allowed && (
        <video key={size} ref={ref} muted loop playsInline preload="metadata" aria-hidden tabIndex={-1} onPlaying={() => setPlaying(true)} className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-1000", playing ? "opacity-100" : "opacity-0")}>
          <source src={`/media/videos/${id}-${size}.webm`} type="video/webm" />
          <source src={`/media/videos/${id}-${size}.mp4`} type="video/mp4" />
        </video>
      )}
      {allowed && (
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play background film" : "Pause background film"} className="glass-dark pointer-events-auto absolute right-3 top-20 z-20 grid size-11 place-items-center">
          {paused ? <Play className="size-4" strokeWidth={1.4} /> : <Pause className="size-4" strokeWidth={1.4} />}
        </button>
      )}
    </div>
  );
}
