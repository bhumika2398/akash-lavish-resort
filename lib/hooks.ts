"use client";
import { useSyncExternalStore } from "react";

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(query).matches,
    () => false,
  );
}
export const useMediaQuery = useMedia;
export const usePrefersReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
export const useDesktopPointer = () => useMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");

let capable: boolean | undefined;
function detect() {
  if (capable !== undefined) return capable;
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if ((n.deviceMemory ?? 8) <= 4 || n.hardwareConcurrency <= 4 || n.connection?.saveData) return (capable = false);
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return (capable = !!gl);
}
/** False on the server, on touch or small screens, on low-power devices and when reduced motion is requested. */
export function useCanRender3D() {
  const desktop = useDesktopPointer(), reduced = usePrefersReducedMotion();
  const ok = useSyncExternalStore(() => () => {}, () => desktop && detect(), () => false);
  return ok && !reduced;
}
