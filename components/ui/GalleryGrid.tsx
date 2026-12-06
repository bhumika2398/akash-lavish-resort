"use client";
import { useState } from "react";
import { Lightbox } from "@/components/arc/Lightbox";
import { Photo, Placeholder } from "./Photo";
import { images, type ImageKey, type SiteImage } from "@/data/media";

/** Masonry that keeps each photograph's own proportions. */
export function GalleryGrid({ items, columns = "columns-2 lg:columns-4" }: { items: ImageKey[]; columns?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const real = items.filter((id) => images[id].src);
  const missing = items.filter((id) => !images[id].src);
  return (
    <>
      <ul className={`${columns} gap-2`}>
        {real.map((id, i) => {
          const m: SiteImage = images[id];
          return (
            <li key={id} className="mb-2 break-inside-avoid">
              <button type="button" onClick={() => setIndex(i)} aria-label={`Enlarge: ${m.alt}`} className="group relative block w-full overflow-hidden" style={{ aspectRatio: `${m.width} / ${m.height}` }}>
                <Photo id={id} alt="" sizes="(min-width:1024px) 25vw, 50vw" className="transition-transform duration-1000 ease-soft group-hover:scale-105" />
                <span aria-hidden className="glass label absolute bottom-2 left-2 max-w-[90%] truncate px-2 py-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{m.caption}</span>
              </button>
            </li>
          );
        })}
        {missing.map((id) => <li key={id} className="relative mb-2 aspect-[4/3] break-inside-avoid"><Placeholder label={images[id].caption} /></li>)}
      </ul>
      <Lightbox ids={real} index={index} onIndex={setIndex} />
    </>
  );
}
