import Link from "next/link";
import { Phone } from "lucide-react";
import { Parallax } from "@/components/motion/Depth";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/data/media";
import { stayPackage } from "@/data/package";
import { site } from "@/data/site";
import { telHref } from "@/lib/utils";
import { BookButton } from "./Book";

/** Arrival: the lake itself, one line, one button. */
export function Arrival() {
  return (
    <section aria-labelledby="arrival-title" className="arrival relative h-svh min-h-[36rem] overflow-hidden bg-night text-mist">
      <Parallax className="h-full">
        <div className="arrival-film absolute inset-0"><div className="absolute -inset-4 transition-transform duration-1000 ease-out [transform:translate3d(calc(var(--px,0)*-18px),calc(var(--py,0)*-12px),0)]"><LoopVideo id="lake" priority /></div></div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(31_43_28/0.85),rgb(31_43_28/0.15)_45%,rgb(31_43_28/0.05)_70%,rgb(31_43_28/0.55))]" />
        <div className="arrival-copy pointer-events-none relative flex h-full flex-col items-center justify-end px-6 pb-28 text-center [&_button]:pointer-events-auto">
          <h1 id="arrival-title" className="text-[clamp(3.4rem,9.5vw,9rem)] font-medium leading-[0.92] tracking-[-0.02em] transition-transform duration-1000 ease-out [transform:translate3d(calc(var(--px,0)*14px),0,0)]">
            <span className="block overflow-hidden pb-[0.06em]"><span className="title-in" style={{ animationDelay: "0.1s" }}>Wake up</span></span>
            <span className="block overflow-hidden pb-[0.12em]"><span className="title-in italic" style={{ animationDelay: "0.22s" }}>to the water.</span></span>
          </h1>
          <p className="line-in mt-5 text-base tracking-wide text-mist/85">Akash Lavish Resort, by the Kanva Dam, Channapatna</p>
          <BookButton className="line-in mt-8" />
        </div>
      </Parallax>
    </section>
  );
}

/** The place, in one sentence. */
export function Place() {
  return (
    <section aria-label="The place" className="bg-glacier py-[clamp(7rem,16vh,12rem)]">
      <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <p data-reveal="rise" className="font-display text-[clamp(2.2rem,4.4vw,4.4rem)] leading-[1.12] text-cocoa lg:col-span-7">Brick cottages and a glass-fronted house, set among mango and coconut trees beside <em>still water.</em></p>
        <div data-reveal="arch" className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full lg:col-span-4 lg:col-start-9"><Photo id="cottage-night" sizes="(min-width:1024px) 30vw, 90vw" /></div>
      </div>
    </section>
  );
}

/** The signature moment: scrolling walks up to the glass house and through its door. */
export function Doorway() {
  return (
    <section aria-labelledby="door-title" className="door bg-night text-mist">
      <div className="door-stage">
        <figure className="door-out"><Photo id="glass-hero" sizes="(max-width: 767px) 260vw, 200vw" /></figure>
        <p aria-hidden className="door-hint font-display italic">Come in.</p>
        <figure className="door-in">
          <Photo id="glass-loft" sizes="(max-aspect-ratio: 4/3) 135vh, 100vw" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
          <figcaption className="door-words wrap absolute inset-x-0 bottom-0 pb-24">
            <h2 id="door-title" className="text-h1">The Glass House</h2>
            <p className="mt-3 max-w-md text-lg">A steel stair, a loft under the ridge and a gable full of garden.</p>
            <Link href="/stay/the-glasshouse" className="link-line mt-5">See inside</Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const stays: { href: string; image: ImageKey; name: string; line: string }[] = [
  { href: "/stay/mangalore-cottages", image: "cottage-bed", name: "Mangalore Cottages", line: "Red brick walls and an open tiled roof you can see from bed." },
  { href: "/stay/the-glasshouse", image: "glass-front", name: "The Glass House", line: "An A-frame with a glazed front. There is only one." },
];

/** Two ways to sleep. */
export function Stays() {
  return (
    <section aria-labelledby="stays-title" className="bg-glacier py-[clamp(6rem,14vh,10rem)]">
      <div className="wrap">
        <h2 id="stays-title" data-reveal="rise" className="text-h1">Where you sleep</h2>
        <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {stays.map((s, i) => (
            <li key={s.href} className={i ? "md:pt-32" : ""}>
              <Link href={s.href} className="group block">
                <span data-reveal="arch" className="relative block aspect-[4/5] overflow-hidden"><Photo id={s.image} sizes="(min-width:768px) 46vw, 92vw" className="transition-transform duration-[1600ms] ease-soft group-hover:scale-105" /></span>
                <span className="mt-6 block font-display text-h3 text-cocoa">{s.name}</span>
                <span className="mt-2 block max-w-sm text-muted">{s.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const day: { when: string; title: string; text: string; image: ImageKey }[] = [
  { when: "Morning", title: "Under the mangoes", text: "Breakfast, then a slow walk while the grass is still cool.", image: "orchard-wide" },
  { when: "Midday", title: "Off the ground", text: "Rope bridges between the palms, the pool and games on the lawn.", image: "rope-course" },
  { when: "Evening", title: "Gold on the water", text: "Tea and snacks, then the lake as the light goes.", image: "lake-gold" },
  { when: "Night", title: "Lamps and firelight", text: "Dinner, a bonfire and the walk back to your door.", image: "cottage-night" },
];

/** One day here, read sideways on large screens and downwards on small ones. */
export function OneDay() {
  return (
    <section aria-label="A day at the resort" className="day bg-night text-mist">
      <div className="day-stage">
        <ol className="day-track">
          {day.map((d) => (
            <li key={d.when} className="day-panel">
              <div className="day-photo relative overflow-hidden"><Photo id={d.image} sizes="(min-width:1024px) 60vw, 100vw" /></div>
              <div className="day-copy">
                <p className="font-display text-2xl italic text-star">{d.when}</p>
                <h2 className="mt-3 text-h1">{d.title}</h2>
                <p className="mt-5 max-w-sm text-lg text-mist/80">{d.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div aria-hidden className="day-bar"><span /></div>
      </div>
    </section>
  );
}

/** One price, and the way to reach us. */
export function Rate() {
  return (
    <section id="package" aria-labelledby="rate-title" className="relative isolate overflow-clip bg-night text-mist">
      <div aria-hidden className="drift absolute inset-0 -z-10"><Photo id="lake-pink" alt="" sizes="100vw" /></div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/45" />
      <div className="wrap flex justify-center py-[clamp(6rem,16vh,12rem)]">
        <div data-reveal="rise" className="frost w-full max-w-xl px-8 pb-10 text-center sm:px-14 sm:pb-14">
          <h2 id="rate-title" className="font-display text-2xl italic">{stayPackage.name}</h2>
          <p className="mt-4 font-display text-[clamp(4rem,10vw,7rem)] leading-none">₹{stayPackage.price.toLocaleString("en-IN")}</p>
          <p className="mt-1">{stayPackage.unit}</p>
          <p className="mx-auto mt-7 max-w-sm border-t border-mist/25 pt-7 leading-8">Your room, a welcome drink, breakfast, lunch, hi-tea and dinner, the adventure course, the pool, rain dance and bonfire.</p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <BookButton />
            <a href={telHref()} className="inline-flex min-h-11 items-center gap-2 underline-offset-8 hover:underline"><Phone aria-hidden className="size-4" />{site.contact.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
