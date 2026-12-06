"use client";
import { useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

/** Content rises as it scrolls into view (see RevealRoot). */
export function Rise({ children, className }: { children: ReactNode; className?: string; delay?: number }) {
  return <div data-reveal="rise" className={className}>{children}</div>;
}

/** Publishes the pointer position as --px and --py (-0.5 to 0.5) so child layers can move at different depths. */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const still = useReducedMotion();
  return (
    <div className={className}
      onPointerMove={(e) => {
        if (still || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        e.currentTarget.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      }}
      onPointerLeave={(e) => { e.currentTarget.style.setProperty("--px", "0"); e.currentTarget.style.setProperty("--py", "0"); }}>
      {children}
    </div>
  );
}
