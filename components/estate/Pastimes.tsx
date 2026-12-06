"use client";
import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { activities, groups } from "@/data/activities";
import { images, type ImageKey } from "@/data/media";
import { cn } from "@/lib/utils";

/** Everything there is to do, as a quiet index. Pointing at a name changes the picture. */
export function Pastimes({ title = "Things to do" }: { title?: string }) {
  const [shown, setShown] = useState<ImageKey>("act-zipline");
  const [seen, setSeen] = useState<ImageKey[]>(["act-zipline"]);
  const show = (id: ImageKey | null) => { if (!id) return; setShown(id); setSeen((s) => (s.includes(id) ? s : [...s, id])); };
  const representative = (id: ImageKey) => Boolean((images[id] as { representative?: boolean }).representative);
  return (
    <section id="adventures" aria-labelledby="pastimes-title" className="bg-sand py-[clamp(6rem,14vh,10rem)]">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <h2 id="pastimes-title" data-reveal="rise" className="text-h1">{title}</h2>
          <div className="mt-12 space-y-10">
            {groups.map((g) => (
              <div key={g.id} data-reveal="rise" className="grid gap-2 border-t border-line pt-5 sm:grid-cols-[9rem_1fr]">
                <h3 className="pt-2 font-display text-xl italic text-muted">{g.title}</h3>
                <ul className="flex flex-wrap gap-x-7">
                  {activities.filter((a) => a.group === g.id).map((a) => (
                    <li key={a.slug} id={a.slug}>
                      <button type="button" aria-pressed={a.image === shown} onPointerEnter={() => show(a.image)} onFocus={() => show(a.image)} onClick={() => show(a.image)}
                        className={cn("min-h-12 font-display text-[clamp(1.8rem,2.8vw,2.7rem)] leading-tight transition-colors duration-300", a.image === shown ? "italic text-cocoa" : "text-ink hover:text-cocoa")}>{a.title}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <figure className="min-w-0 max-lg:order-first lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="relative mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-t-[999px] bg-night lg:aspect-[4/5]">
              {seen.map((id) => <div key={id} className={cn("absolute inset-0 transition-[opacity,scale] duration-700 ease-soft", id === shown ? "scale-100 opacity-100" : "scale-110 opacity-0")}><Photo id={id} sizes="(min-width:1024px) 38vw, 92vw" /></div>)}
            </div>
            <figcaption className="mt-3 text-center text-sm text-muted">{images[shown].caption}{representative(shown) && ". Representative photograph."}</figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
