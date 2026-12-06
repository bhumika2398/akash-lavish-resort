"use client";
import { LayoutGroup } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { galleryTabs, shots, shotsFor, type Shot, type TabId } from "@/data/gallery";
import { cn } from "@/lib/utils";
import type { Open } from "./Frame";
import { GalleryHero } from "./GalleryHero";
import { Mosaic } from "./ScrollScenes";
import { Viewer, type View } from "./Viewer";

export function GalleryExperience({ shared }: { shared?: string }) {
  const [tab, setTab] = useState<TabId>("all");
  const [view, setView] = useState<View | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const items = shotsFor(tab);

  const show = (list: Shot[], id: string, origin: string | null) => {
    if (!dialog.current?.open) dialog.current?.showModal(); // before the state change, so layout can be measured
    setView({ items: list, index: Math.max(0, list.findIndex((s) => s.id === id)), origin });
  };
  const open: Open = (shot, origin) => show(items.some((s) => s.id === shot.id) ? items : shots, shot.id, origin);
  const close = () => { dialog.current?.close(); setView(null); };

  useEffect(() => {
    if (!shared || !shots.some((s) => s.id === shared)) return;
    const t = setTimeout(() => {
      if (!dialog.current?.open) dialog.current?.showModal();
      setView({ items: shots, index: shots.findIndex((s) => s.id === shared), origin: null });
    }, 0);
    return () => clearTimeout(t);
  }, [shared]);

  const choose = (id: TabId) => {
    if (id === tab) return;
    const marker = (top.current?.getBoundingClientRect().top ?? 0) + scrollY - 64;
    if (scrollY > marker) scrollTo({ top: marker, behavior: "instant" });
    setTab(id);
  };

  return (
    <LayoutGroup>
      <GalleryHero onOpen={open} />
      <div ref={top} />
      <div className="sticky top-20 z-40 border-y border-white/15 bg-night/80 text-white backdrop-blur-xl">
        <div role="group" aria-label="Filter the gallery" className="scrollbar-none mx-auto flex max-w-site gap-1 overflow-x-auto px-3 py-2 xl:justify-center" data-lenis-prevent-horizontal>
          {galleryTabs.filter((t) => shotsFor(t.id).length).map((t) => <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => choose(t.id)} className={cn("flex min-h-11 shrink-0 items-center gap-2 border px-4 text-sm transition-colors", tab === t.id ? "border-star bg-star text-ink" : "border-transparent hover:border-white/40")}>{t.label}</button>)}
        </div>
      </div>
      <div key={tab}><Mosaic items={items} onOpen={open} /></div>
      <Viewer ref={dialog} view={view} onIndex={(index) => setView((v) => v && { ...v, index, origin: null })} onClose={close} />
    </LayoutGroup>
  );
}
