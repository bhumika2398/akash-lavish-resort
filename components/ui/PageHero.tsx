import type { ReactNode } from "react";
import { HeroStage } from "@/components/three/HeroStage";
import { LoopVideo } from "./LoopVideo";
import { Photo } from "./Photo";
import type { ImageKey, VideoKey } from "@/data/media";
import { cn } from "@/lib/utils";

interface Props { image: ImageKey; video?: VideoKey; eyebrow: string; title: string; subtitle?: string; height?: "full" | "tall"; crumbs?: { label: string; href?: string }[]; aside?: ReactNode; children?: ReactNode }

/** Opens every page: photograph, light warm overlay, breadcrumbs, giant serif H1 and an optional glass panel. */
export function PageHero({ image, video, title, subtitle, height = "tall", aside, children }: Props) {
  const full = height === "full";
  return (
    <header className={cn("relative isolate flex flex-col justify-end text-white", full ? "min-h-[85svh]" : "min-h-[max(72svh,30rem)]")}>
      <div className="absolute inset-0 overflow-hidden bg-night">
        <HeroStage atmosphere={full}>{video ? <LoopVideo id={video} priority /> : <Photo id={image} preload sizes="100vw" />}</HeroStage>
        <div aria-hidden className="absolute inset-0 pointer-events-none bg-[linear-gradient(0deg,rgb(20_28_17/0.85)_0%,rgb(20_28_17/0.45)_45%,rgb(69_80_31/0.08)_72%,rgb(20_28_17/0.5)_100%),linear-gradient(90deg,rgb(20_28_17/0.4),transparent_65%)]" />
      </div>
      <div className={cn("wrap pointer-events-none relative grid [&_a]:pointer-events-auto [&_.glass-dark]:pointer-events-auto items-end gap-6 pt-28 lg:grid-cols-12", full ? "pb-20 md:pb-24" : "pb-16")}>
        <div className={aside ? "lg:col-span-8" : "lg:col-span-12"}>
          <h1 className={cn("line-in mt-3 [text-shadow:0_1px_30px_rgb(20_28_17/0.4)]", full ? "text-giant" : "text-h1")}>{title}</h1>
          {subtitle && <p className="line-in mt-4 max-w-md [animation-delay:0.12s] [text-shadow:0_1px_12px_rgb(20_28_17/0.7)]">{subtitle}</p>}
          {children && <div className="line-in mt-6">{children}</div>}
        </div>
        {aside && <div className="glass-dark hidden p-5 lg:col-span-4 lg:block">{aside}</div>}
      </div>
    </header>
  );
}
