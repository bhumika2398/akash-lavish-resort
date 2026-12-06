"use client";
import { categoryLabel, type Shot } from "@/data/gallery";
import { Frame, type Open } from "./Frame";

/** The dense grid, for looking through everything quickly. */
export function Mosaic({ items, onOpen }: { items: Shot[]; onOpen: Open }) {
  return (
    <section aria-labelledby="mosaic-title" className="bg-night px-3 py-12 text-white sm:px-6">
      <div className="mx-auto max-w-[100rem]">
        <h2 id="mosaic-title" className="sr-only">Every photograph and film</h2>
        <ul className="mt-3 columns-2 gap-3 md:columns-3 xl:columns-4">
          {items.map((s) => (
            <li key={s.id} className="group/tile relative mb-2 break-inside-avoid overflow-hidden" style={{ aspectRatio: `${s.width}/${s.height}` }}>
              <Frame shot={s} origin="grid" onOpen={onOpen} sizes="(min-width:1280px) 20vw, (min-width:768px) 33vw, 50vw" shape="" />
              <p aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-3 pt-10 text-sm transition-[translate,opacity] duration-500 ease-soft group-focus-within/tile:!translate-y-0 group-focus-within/tile:!opacity-100 group-hover/tile:!translate-y-0 group-hover/tile:!opacity-100 [@media(hover:hover)]:translate-y-full [@media(hover:hover)]:opacity-0"><span className="credit block !text-[0.6rem] text-star">{categoryLabel[s.category]}</span>{s.caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
