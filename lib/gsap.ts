"use client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
export const MOTION = "(prefers-reduced-motion: no-preference)";
/** Scroll effects that cost layout work run on large screens only. */
export const RICH_MOTION = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
export { gsap, useGSAP, ScrollTrigger, SplitText };
