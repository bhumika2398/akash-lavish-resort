"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, RICH_MOTION, useGSAP } from "@/lib/gsap";
import { useCanRender3D } from "@/lib/hooks";

const Dust = dynamic(() => import("./Dust"), { ssr: false });

/** Depth around a real photograph: scroll parallax, a slight mouse tilt, and (on capable desktops) light and dust. */
export function HeroStage({ children, atmosphere }: { children: ReactNode; atmosphere?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const capable = useCanRender3D();
  const [idle, setIdle] = useState(false);
  // The 3D layer loads on the first sign of a visitor, so it never competes with the first paint.
  useEffect(() => {
    const wake = () => setIdle(true);
    const events = ["pointermove", "scroll", "keydown"] as const;
    events.forEach((e) => addEventListener(e, wake, { once: true, passive: true }));
    return () => events.forEach((e) => removeEventListener(e, wake));
  }, []);
  useGSAP(() => {
    gsap.matchMedia().add(RICH_MOTION, () => {
      gsap.to("[data-depth]", { yPercent: 10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
  }, { scope: root });
  useEffect(() => {
    if (!capable || !atmosphere || !plane.current) return;
    const rx = gsap.quickTo(plane.current, "rotationX", { duration: 1.2 }), ry = gsap.quickTo(plane.current, "rotationY", { duration: 1.2 });
    const move = (e: PointerEvent) => { ry((e.clientX / innerWidth - 0.5) * 2.4); rx((e.clientY / innerHeight - 0.5) * -1.6); };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [capable, atmosphere]);
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden [perspective:1400px]">
      <div data-depth className="absolute inset-0"><div ref={plane} className={atmosphere ? "absolute -inset-5" : "absolute inset-0"}>{children}</div></div>
      {atmosphere && capable && idle && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
          <div className="ray absolute -top-1/4 right-[14%] h-[120%] w-[16%] rotate-[26deg] bg-gradient-to-b from-[#ffe7b0]/40 to-transparent mix-blend-screen blur-3xl" />
          <div className="ray absolute -top-1/4 right-[38%] h-full w-[7%] rotate-[26deg] bg-gradient-to-b from-[#ffe7b0]/30 to-transparent mix-blend-screen blur-2xl [animation-delay:-4s]" />
          <Dust />
        </div>
      )}
    </div>
  );
}
