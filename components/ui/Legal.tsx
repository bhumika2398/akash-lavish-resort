import { PageHero } from "./PageHero";
import { Fact } from "./Confirm";
import type { ImageKey } from "@/data/media";

export function Legal({ title, image, sections }: { title: string; image: ImageKey; sections: [string, string][] }) {
  return (
    <div>
      <PageHero image={image} eyebrow="Policies" title={title} crumbs={[{ label: title }]} />
      <div className="wrap py-section">
        <p className="label mb-4 text-muted">Draft text · have it reviewed before publishing</p>
        {sections.map(([h, p]) => <section key={h} id={h.toLowerCase().replace(/\s+/g, "-")} className="grid gap-3 border-t border-line py-6 lg:grid-cols-12"><h2 className="text-h3 lg:col-span-4">{h}</h2><p className="text-muted lg:col-span-8"><Fact>{p}</Fact></p></section>)}
      </div>
    </div>
  );
}
