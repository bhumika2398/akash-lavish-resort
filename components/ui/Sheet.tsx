"use client";
import { useEffect, useRef, type ComponentProps } from "react";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Glass modal on a native dialog: focus trapping and Escape come from the platform. */
export function Sheet({ open, onClose, label, children, className, ...props }: Omit<ComponentProps<"dialog">, "open" | "onClose"> & { open: boolean; onClose: () => void; label: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  useEffect(() => {
    const d = ref.current;
    if (!d || !open) return;
    if (!d.open) d.showModal();
    lenis?.stop();
    return () => { d.close(); lenis?.start(); };
  }, [open, lenis]);
  return (
    <dialog ref={ref} aria-label={label} className={cn("sheet", className)} onCancel={(e) => { e.preventDefault(); onClose(); }} data-lenis-prevent {...props}>
      {open && (
        <div className="glass-dark relative h-full overflow-y-auto">
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid size-11 place-items-center border border-white/40"><X className="size-5" strokeWidth={1.2} /></button>
          {children}
        </div>
      )}
    </dialog>
  );
}
