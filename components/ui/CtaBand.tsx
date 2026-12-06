import { Photo } from "./Photo";
import { BookButton } from "@/components/estate/Book";
import type { ImageKey } from "@/data/media";

/** Closing call to action over a photograph. */
export function CtaBand({ title = "Come and stay a while.", text = "Send us your dates and we will tell you what is free.", image = "lake-pink" }: { title?: string; text?: string; image?: ImageKey }) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-clip bg-night text-mist">
      <div aria-hidden className="drift absolute inset-0 -z-10"><Photo id={image} alt="" sizes="100vw" /></div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/55" />
      <div data-reveal="rise" className="wrap flex flex-col items-center py-[clamp(6rem,16vh,11rem)] text-center"><h2 id="cta-title" className="text-h1">{title}</h2><p className="mb-8 mt-4 max-w-md">{text}</p><BookButton /></div>
    </section>
  );
}
