"use client";
import { useEffect, useState } from "react";
import { Check, Info, X } from "lucide-react";
import type { Toast } from "@/lib/toast";

export function Toaster() {
  const [item, setItem] = useState<Toast | null>(null);
  useEffect(() => {
    const on = (e: Event) => setItem((e as CustomEvent<Toast>).detail);
    addEventListener("toast", on);
    return () => removeEventListener("toast", on);
  }, []);
  useEffect(() => { if (!item) return; const t = setTimeout(() => setItem(null), 8000); return () => clearTimeout(t); }, [item]);
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-20 z-[60] flex justify-center md:bottom-6">
      {item && (
        <div className="glass-dark pointer-events-auto flex max-w-md items-start gap-3 !bg-[#2a3925]/95 p-4">
          {item.ok ? <Check aria-hidden className="mt-0.5 size-4 shrink-0" /> : <Info aria-hidden className="mt-0.5 size-4 shrink-0" />}
          <p>{item.text}</p>
          <button type="button" aria-label="Dismiss" onClick={() => setItem(null)} className="-m-2 grid size-11 shrink-0 place-items-center"><X className="size-4" /></button>
        </div>
      )}
    </div>
  );
}
