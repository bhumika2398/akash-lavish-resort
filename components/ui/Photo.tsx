import Image, { type ImageProps } from "next/image";
import { images, type ImageKey, type SiteImage } from "@/data/media";
import { cn } from "@/lib/utils";

/** A neutral, labelled slot for media that does not exist yet. */
export function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div role="img" aria-label={`Photograph to come: ${label}`} className={cn("absolute inset-0 grid place-items-center border border-dashed border-lake/50 bg-sand p-3 text-center text-ink [--muted:#5e5242]", className)}>
      <span className="label">Photo to come<span className="mt-1 block text-muted">{label}</span></span>
    </div>
  );
}

/** A photograph from the media index that fills its (positioned) parent. */
export function Photo({ id, className, alt, placeholder, style, ...props }: Omit<ImageProps, "src" | "alt" | "id"> & { id: ImageKey; alt?: string }) {
  const image: SiteImage = images[id];
  if (!image.src) return <Placeholder label={image.caption} className={className} />;
  return <Image src={image.src} alt={alt ?? image.alt} fill placeholder={placeholder ?? "blur"} blurDataURL={image.blur} className={cn("object-cover [filter:saturate(0.96)]", className)} style={{ objectPosition: image.focal, ...style }} {...props} />;
}
