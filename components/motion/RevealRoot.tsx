"use client";
import { useEffect } from "react";

/** One observer for every [data-reveal] on the page. Without script, everything is simply visible. */
export function RevealRoot() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    const watch = () => document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
    watch();
    const changes = new MutationObserver(watch);
    changes.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); changes.disconnect(); };
  }, []);
  return null;
}
