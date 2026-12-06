"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import { MotionConfig } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const ref = useRef<LenisRef>(null);
  const reduced = usePrefersReducedMotion();
  const large = useMediaQuery("(min-width: 1024px)");
  useEffect(() => {
    if (!large) return;
    const tick = (t: number) => ref.current?.lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const off = ref.current?.lenis?.on("scroll", ScrollTrigger.update);
    return () => { gsap.ticker.remove(tick); off?.(); };
  }, [reduced, large]);
  return (
    <ReactLenis root ref={ref} options={{ autoRaf: false, lerp: 0.1, smoothWheel: large && !reduced, anchors: large ? { offset: -130 } : false }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  );
}
